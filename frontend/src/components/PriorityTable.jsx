import React from 'react';
import { AlertCircle, Eye, Info } from 'lucide-react';

const PriorityBadge = ({ level }) => {
  const colors = {
    High: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };
  
  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${colors[level] || colors.Low}`}>
      {level}
    </span>
  );
};

const PriorityTable = ({ areas }) => {
  if (!areas || areas.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
          <AlertCircle className="text-gray-500" size={32} />
        </div>
        <h3 className="text-lg font-medium text-gray-300">No Needs Reported</h3>
        <p className="text-gray-500 mt-2">Submit field data via the Data Entry portal to populate this table.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/5 border-y border-white/5 text-xs uppercase tracking-wider text-gray-400">
            <th className="p-4 font-medium">Area</th>
            <th className="p-4 font-medium">Category</th>
            <th className="p-4 font-medium">Priority Score</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium">AI Insights</th>
            <th className="p-4 font-medium text-center">Confidence</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {areas.map((area) => (
            <tr key={area.id} className="hover:bg-white/[0.02] transition-colors relative group">
              <td className="p-4 font-medium text-gray-200">
                {area.area}
                {area.hiddenNeed && (
                  <span className="ml-2 inline-flex items-center gap-1 text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-sm border border-purple-500/30 uppercase tracking-widest font-bold">
                    <Eye size={10} /> Hidden Need
                  </span>
                )}
              </td>
              <td className="p-4 text-sm text-gray-400 capitalize">{area.problemType}</td>
              <td className="p-4">
                <div className="font-mono text-lg text-white font-bold">{area.score}</div>
              </td>
              <td className="p-4">
                <PriorityBadge level={area.priorityLevel} />
              </td>
              <td className="p-4 w-1/3">
                <div className="text-sm text-gray-300 line-clamp-2">
                  {area.explanation}
                </div>
                {area.missingInformation && area.missingInformation.length > 0 && (
                  <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
                    <Info size={12} /> Missing: {area.missingInformation.join(', ')}
                  </div>
                )}
              </td>
              <td className="p-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <span className={`text-sm font-bold ${area.confidenceScore > 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {area.confidenceScore}%
                  </span>
                  <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${area.confidenceScore > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${area.confidenceScore}%` }}
                    />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriorityTable;
