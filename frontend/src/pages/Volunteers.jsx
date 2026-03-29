import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserCheck, MapPin, BriefcaseMedical } from 'lucide-react';

const Volunteers = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/match-volunteers');
      setMatches(response.data.matches || []);
    } catch (error) {
      console.error('Error fetching volunteer matches:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up max-w-5xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Smart Volunteer Matching</h1>
          <p className="text-gray-400">Algorithmic assignments based on skills, location, and area priority.</p>
        </div>
        <button 
          onClick={fetchMatches}
          disabled={loading}
          className="bg-white/5 hover:bg-white/10 text-white font-medium px-4 py-2 rounded-lg transition-colors border border-white/10 flex items-center gap-2"
        >
          {loading ? 'Crunching Match Data...' : 'Refresh Algorithm'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 flex justify-center text-indigo-500">
             <div className="w-10 h-10 border-4 border-current border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : matches.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-[#111111]/80 backdrop-blur-md rounded-2xl border border-white/5">
             <UserCheck className="mx-auto text-gray-500 mb-4" size={48} />
             <h3 className="text-xl font-medium text-white">No Match Recommendations</h3>
             <p className="text-gray-400 mt-2">Add more field data or register more volunteers.</p>
          </div>
        ) : (
          matches.map((match, idx) => (
            <div key={idx} className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300">
              
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/30">
                  <UserCheck size={24} />
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
                  Assigned
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white">{match.volunteerName}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-400 mt-1 capitalize">
                <BriefcaseMedical size={14} /> {match.skill} Expert
              </div>
              
              <div className="mt-6 border-t border-white/5 pt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Target Zone:</span>
                  <span className="text-gray-200 font-medium flex items-center gap-1">
                    <MapPin size={14} className="text-indigo-400" /> {match.areaName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Proximity:</span>
                  <span className="text-gray-200 font-medium">{match.distance}</span>
                </div>
              </div>

              <div className="mt-4 bg-indigo-500/5 rounded-lg p-3 border border-indigo-500/10 text-xs text-indigo-200">
                <strong className="block text-indigo-400 mb-1">AI Reasoning:</strong>
                {match.reason}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Volunteers;
