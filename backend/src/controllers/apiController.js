const { db } = require('../config/firebase');
const geminiService = require('../services/geminiService');

const calculateScore = (people, urgency, resources) => {
  const safeResources = Math.max(Number(resources) || 1, 1);
  const score = (Number(people) * Number(urgency)) / safeResources;
  return score;
};

const getPriorityLevel = (score) => {
  if (score > 100) return 'High';
  if (score > 30) return 'Medium';
  return 'Low';
};

exports.ingestData = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text input is required' });
    }

    // Fetch minimal context of existing areas for deduplication checking
    const areasSnapshot = await db.collection('areas').get();
    const existingAreasContext = areasSnapshot.docs.map(doc => {
      const data = doc.data();
      return { id: doc.id, area: data.area, problemType: data.problemType };
    });

    const structuredResults = await geminiService.processReportData(text, existingAreasContext);
    
    // In case the AI returned a single object instead of an array, wrap it
    const resultsArray = Array.isArray(structuredResults) ? structuredResults : [structuredResults];
    
    const processedRecords = [];

    for (const item of resultsArray) {
      // Calculate score and priority level
      const score = calculateScore(item.peopleCount, item.urgencyValue, item.resourcesAvailable);
      const priority = getPriorityLevel(score);

      const areaRecord = {
        ...item,
        score: parseFloat(score.toFixed(2)),
        priorityLevel: priority,
        createdAt: new Date().toISOString()
      };

      const docRef = await db.collection('areas').add(areaRecord);
      processedRecords.push({ id: docRef.id, ...areaRecord });
    }

    res.status(200).json({
      message: 'Data processed successfully',
      data: processedRecords
    });
  } catch (error) {
    console.error('Error ingesting data:', error);
    res.status(500).json({ error: 'Failed to process data through AI' });
  }
};

exports.getAreas = async (req, res) => {
  try {
    const snapshot = await db.collection('areas').get();
    const areas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    // Sort by score descending
    areas.sort((a, b) => b.score - a.score);
    res.status(200).json(areas);
  } catch (error) {
    console.error('Error fetching areas:', error);
    res.status(500).json({ error: 'Failed to fetch areas' });
  }
};

// Seeding dummy volunteers if empty
const seedVolunteers = async () => {
    const defaultVolunteers = [
      { name: 'Dr. Sarah', skill: 'medical', location: 'City Center' },
      { name: 'John Doe', skill: 'food', location: 'North District' },
      { name: 'Alice Smith', skill: 'education', location: 'South District' },
      { name: 'Nurse Joy', skill: 'medical', location: 'East District' },
      { name: 'Chef Mike', skill: 'food', location: 'West District' },
    ];
    for (const v of defaultVolunteers) {
        await db.collection('volunteers').add(v);
    }
    return defaultVolunteers;
};

exports.matchVolunteers = async (req, res) => {
  try {
    // 1. Get all areas that need help
    const areasSnapshot = await db.collection('areas').get();
    const areas = areasSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // 2. Get available volunteers
    let volunteersSnapshot = await db.collection('volunteers').get();
    let volunteers = volunteersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    if (volunteers.length === 0) {
        // Seed volunteers for MVP demonstration
        await seedVolunteers();
        volunteersSnapshot = await db.collection('volunteers').get();
        volunteers = volunteersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }

    const matches = [];

    // Simple matching algorithm: Match high priority areas first with matching skills
    areas.sort((a, b) => b.score - a.score);

    for (const area of areas) {
      // Find volunteers with matching skill
      const suitableVolunteers = volunteers.filter(v => v.skill === area.problemType && !v.assigned);
      
      if (suitableVolunteers.length > 0) {
        const assignedVolunteer = suitableVolunteers[0];
        assignedVolunteer.assigned = true; // Mark as assigned for this run
        
        matches.push({
          areaId: area.id,
          areaName: area.area,
          problemType: area.problemType,
          volunteerId: assignedVolunteer.id,
          volunteerName: assignedVolunteer.name,
          skill: assignedVolunteer.skill,
          distance: 'Nearby', // For MVP, assume nearby or generate mock distance
          reason: `Assigned due to ${assignedVolunteer.skill} skill and urgency of the area.`
        });
      }
    }

    res.status(200).json({ matches });
  } catch (error) {
    console.error('Error matching volunteers:', error);
    res.status(500).json({ error: 'Failed to match volunteers' });
  }
};

exports.simulateImpact = async (req, res) => {
  try {
    const { areaId, areaData, proposedVolunteers, proposedResources } = req.body;
    
    // We can either use areaId to fetch from DB, or use areaData if sent directly
    let targetArea = areaData;
    if (areaId && !targetArea) {
      const areaSnapshot = await db.collection('areas').get();
      const docs = areaSnapshot.docs.map(d=>({id: d.id, ...d.data()}));
      targetArea = docs.find(d => d.id === areaId);
    }

    if (!targetArea) {
      return res.status(404).json({ error: 'Area not found for simulation' });
    }

    const simulationResult = await geminiService.simulateImpact(
      targetArea, 
      proposedVolunteers || 0, 
      proposedResources || 0
    );

    res.status(200).json({
      area: targetArea.area,
      simulation: simulationResult
    });
  } catch (error) {
    console.error('Error predicting impact:', error);
    res.status(500).json({ error: 'Failed to simulate impact' });
  }
};
