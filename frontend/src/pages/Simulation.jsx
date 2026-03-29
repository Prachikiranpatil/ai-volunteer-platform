import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Target, Users, Package, Play, RefreshCw, BarChart } from 'lucide-react';

const Simulation = () => {
  const [areas, setAreas] = useState([]);
  const [selectedAreaId, setSelectedAreaId] = useState('');
  const [volunteers, setVolunteers] = useState(5);
  const [resources, setResources] = useState(500);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/areas')
      .then(res => {
        setAreas(res.data);
        if (res.data.length > 0) setSelectedAreaId(res.data[0].id);
      })
      .catch(err => console.error(err));
  }, []);

  const handleSimulate = async (e) => {
    e.preventDefault();
    if (!selectedAreaId) return;

    setLoading(true);
    setResult(null);
    try {
      const response = await axios.post('http://localhost:5000/api/simulate', {
        areaId: selectedAreaId,
        proposedVolunteers: volunteers,
        proposedResources: resources
      });
      setResult(response.data.simulation);
    } catch (error) {
      console.error(error);
      alert('Simulation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">AI What-If Simulation</h1>
          <p className="text-gray-400">Predict the impact of hypothetic resource allocations before making decisions.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 shadow-inner">
          <Target size={18} />
          <span className="text-sm font-medium">Powered by Gemini</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            
            <form onSubmit={handleSimulate} className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target Crisis Area</label>
                <select 
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl p-3 text-gray-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 appearance-none shadow-inner"
                  value={selectedAreaId}
                  onChange={(e) => setSelectedAreaId(e.target.value)}
                >
                  <option value="" disabled>Select an area</option>
                  {areas.map(a => (
                    <option key={a.id} value={a.id}>{a.area} - Priority: {a.priorityLevel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center justify-between">
                  <span>Proposed Volunteers</span>
                  <span className="text-indigo-400 font-mono text-lg">{volunteers}</span>
                </label>
                <div className="flex items-center gap-4">
                  <Users size={20} className="text-gray-500" />
                  <input 
                    type="range" 
                    min="1" max="50" 
                    value={volunteers} 
                    onChange={(e) => setVolunteers(e.target.value)}
                    className="w-full accent-indigo-500 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer hover:bg-gray-700 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center justify-between">
                  <span>Resource Units (Medical/Food)</span>
                  <span className="text-purple-400 font-mono text-lg">{resources}</span>
                </label>
                 <div className="flex items-center gap-4">
                  <Package size={20} className="text-gray-500" />
                  <input 
                    type="range" 
                    min="10" max="2000" step="10"
                    value={resources} 
                    onChange={(e) => setResources(e.target.value)}
                    className="w-full accent-purple-500 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer hover:bg-gray-700 transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !selectedAreaId}
                className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium px-6 py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] disabled:opacity-50 disabled:shadow-none"
              >
                {loading ? <RefreshCw size={20} className="animate-spin" /> : <Play size={20} />}
                <span>{loading ? 'Running AI Model...' : 'Run Simulation'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-8">
          <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl h-full flex flex-col p-8 relative overflow-hidden group shadow-2xl">
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none"></div>

            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                 <div className="relative">
                   <div className="w-16 h-16 border-4 border-indigo-500/20 rounded-full"></div>
                   <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                 </div>
                 <p className="text-indigo-400 font-medium animate-pulse">Calculating complex impact metrics...</p>
                 <p className="text-xs text-gray-500 text-center max-w-xs">Checking historical data trends alongside resource efficacy using generative predictive modeling.</p>
              </div>
            ) : result ? (
              <div className="flex-1 space-y-8 animate-fade-in-up">
                
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                  <BarChart className="text-emerald-400" /> Prediction Results
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-5 shadow-inner">
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Effectiveness Score</p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                         {result.effectivenessScore}%
                       </span>
                    </div>
                    <div className="w-full bg-gray-800 h-1.5 mt-3 rounded-full overflow-hidden">
                       <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full" style={{ width: `${result.effectivenessScore}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex items-start gap-4">
                     <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold border border-indigo-500/30">
                       1
                     </div>
                     <div>
                       <h4 className="text-white font-medium text-lg mb-1">Predicted Impact</h4>
                       <p className="text-gray-400 leading-relaxed text-sm p-4 bg-white/[0.02] rounded-xl border border-white/5 italic">
                         "{result.predictedImpact}"
                       </p>
                     </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4">
                     <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center text-sm font-bold border border-rose-500/30">
                       2
                     </div>
                     <div>
                       <h4 className="text-white font-medium text-lg mb-1">Remaining Shortfall</h4>
                       <p className="text-rose-200/70 leading-relaxed text-sm font-medium">
                         {result.remainingShortfall}
                       </p>
                     </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 relative z-10 transition-opacity group-hover:opacity-70">
                <Target size={64} className="mb-6 text-gray-600 drop-shadow-lg" />
                <h3 className="text-xl font-medium text-gray-300">Awaiting Simulation Parameters</h3>
                <p className="text-sm text-gray-500 max-w-sm mt-3 leading-relaxed">Adjust the sliders and select an area to preview how resource deployment impacts the crisis zone.</p>
              </div>
            )}

            {/* Glowing orb accent */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 ${result ? 'bg-emerald-500/10' : 'bg-transparent'}`}></div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
