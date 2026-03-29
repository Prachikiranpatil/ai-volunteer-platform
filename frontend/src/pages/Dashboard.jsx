import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StatCard from '../components/StatCard';
import PriorityTable from '../components/PriorityTable';
import { AlertTriangle, Users, DatabaseZap, MapPin } from 'lucide-react';

const Dashboard = () => {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAreas();
  }, []);

  const fetchAreas = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/areas');
      setAreas(response.data);
    } catch (error) {
      console.error('Error fetching areas:', error);
    } finally {
      setLoading(false);
    }
  };

  const highPriorityCount = areas.filter(a => a.priorityLevel === 'High').length;
  const totalPeople = areas.reduce((sum, a) => sum + (Number(a.peopleCount) || 0), 0);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">AI Coordination Dashboard</h1>
          <p className="text-gray-400">Real-time crisis intelligence and automated resource allocation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Reports" 
          value={areas.length} 
          subtitle="Processed by Gemini AI"
          icon={DatabaseZap}
          colorClass="bg-indigo-500" 
        />
        <StatCard 
          title="High Priority Zones" 
          value={highPriorityCount} 
          subtitle="Require immediate attention"
          icon={AlertTriangle}
          colorClass="bg-rose-500" 
          trend={{value: 'Critical', isPositive: false}}
        />
        <StatCard 
          title="Total People Affected" 
          value={totalPeople} 
          subtitle="Aggregated from reports"
          icon={Users}
          colorClass="bg-amber-500" 
        />
        <StatCard 
          title="Active Areas" 
          value={areas.filter(a => a.score > 0).length} 
          subtitle="Across all districts"
          icon={MapPin}
          colorClass="bg-emerald-500" 
        />
      </div>

      <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden mt-8 shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div>
            <h2 className="text-xl font-bold text-white">Smart Priority Queue</h2>
            <p className="text-sm text-gray-500 mt-1">Algorithmically ranked areas needing resources.</p>
          </div>
          <button onClick={fetchAreas} className="text-indigo-400 hover:text-indigo-300 text-sm font-medium px-4 py-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors">
            Refresh Data
          </button>
        </div>
        
        {loading ? (
          <div className="p-12 flex justify-center text-indigo-500">
            <div className="w-8 h-8 border-4 border-current border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <PriorityTable areas={areas} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
