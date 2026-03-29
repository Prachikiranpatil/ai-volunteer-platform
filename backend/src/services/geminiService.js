const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'mock_key' });

/**
 * Process unstructured data from NGO sources.
 * Returns structured JSON with fields:
 * - area
 * - problemType (food, medical, education)
 * - peopleCount
 * - urgencyValue (1-10)
 * - resourcesAvailable
 * - explanation (Explainable AI reasoning string)
 * - missingInformation (array of strings)
 * - isDuplicate (boolean, assumed false unless cross-checked in DB)
 * - hiddenNeed (boolean)
 * - hiddenNeedReason (string)
 * - confidenceScore (0-100)
 */
async function processReportData(unstructuredText, existingAreasContext = []) {
  const prompt = `
  You are an expert AI for an NGO Volunteer Coordination Platform.
  Your task is to analyze the following unstructured incoming report:
  "${unstructuredText}"

  Here is a summary of previously reported areas (for duplication/hidden need cross-checks):
  ${JSON.stringify(existingAreasContext)}

  Please output only a valid JSON array of objects representing the identified needs. 
  Each object MUST strictly contain the following keys:
  - "area" (string)
  - "problemType" (string: "food", "medical", "education", or "other")
  - "peopleCount" (number)
  - "urgencyValue" (number from 1 to 10 based on severity described)
  - "resourcesAvailable" (number or 0 if not mentioned)
  - "explanation" (string: brief reasoning for the urgency value based on the text)
  - "missingInformation" (array of strings: what critical data is missing like people count, specific location, etc.)
  - "isDuplicate" (boolean: true if this looks like a report already present in the existingAreasContext)
  - "hiddenNeed" (boolean: true if there are contextual clues that nearby areas or this area has unmentioned related needs)
  - "hiddenNeedReason" (string: explanation of the hidden need, or null)
  - "confidenceScore" (number from 0 to 100 based on the completeness and clarity of the input data)

  Respond with the raw JSON array string only. Do not wrap in markdown \`\`\`.
  `;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'mock_key') {
      console.log('MOCKING GEMINI RESPONSE FOR processReportData');
      return [{
        area: "Simulated Crisis Zone - Sector 7",
        problemType: "medical",
        peopleCount: 150,
        urgencyValue: 8,
        resourcesAvailable: 2,
        explanation: "High priority due to a large number of people lacking critical medical aid.",
        missingInformation: ["Exact location coordinates", "Nature of injuries"],
        isDuplicate: false,
        hiddenNeed: true,
        hiddenNeedReason: "Proximity to industrial zone suggests potential for chemical exposure.",
        confidenceScore: 85
      },
      {
        area: "Simulated Crisis Zone - Sector 9",
        problemType: "food",
        peopleCount: 50,
        urgencyValue: 4,
        resourcesAvailable: 10,
        explanation: "Medium priority. Food supplies are running low but immediate starvation is not present.",
        missingInformation: ["Dietary restrictions"],
        isDuplicate: false,
        hiddenNeed: false,
        hiddenNeedReason: null,
        confidenceScore: 92
      }];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error (processReportData):", error);
    throw error;
  }
}

/**
 * Perform a What-If simulation for resource allocation.
 */
async function simulateImpact(areaData, proposedVolunteers, proposedResources) {
  const prompt = `
  You are an AI Simulation Planner for NGOs.
  Given the following crisis data for an area:
  ${JSON.stringify(areaData)}

  If we send ${proposedVolunteers} volunteers and ${proposedResources} resource units to this area, what would be the predicted impact?
  Consider the "peopleCount" and "urgencyValue" of the area.
  Output a JSON object with:
  - "predictedImpact" (string: A clear summary of the expected outcome, e.g., "5 volunteers can help 60 people and stabilize medical needs.")
  - "remainingShortfall" (string: What needs will still be unmet?)
  - "effectivenessScore" (number 0-100: How effective is this exact allocation?)

  Respond with the raw JSON string only. Do not wrap in markdown \`\`\`.
  `;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'mock_key') {
      console.log('MOCKING GEMINI RESPONSE FOR simulateImpact');
      return {
        predictedImpact: `Dispatching ${proposedVolunteers} volunteers and ${proposedResources} resources will stabilize 80% of current critical patients within 24 hours.`,
        remainingShortfall: "Surgical supplies and specialized doctors will still be insufficient for trauma cases.",
        effectivenessScore: 78
      };
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error (simulateImpact):", error);
    throw error;
  }
}

module.exports = {
  processReportData,
  simulateImpact,
};
