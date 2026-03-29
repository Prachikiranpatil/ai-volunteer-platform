import React from 'react';
import { FileText, Download } from 'lucide-react';

const Reports = () => {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">System Reports</h1>
          <p className="text-gray-400">Export PDF logs of AI processed data and volunteer coordination.</p>
        </div>
        <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          <Download size={18} />
          <span>Export All Data</span>
        </button>
      </div>

      <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-12 text-center shadow-inner mt-8">
        <FileText size={64} className="mx-auto text-gray-500 mb-6" />
        <h3 className="text-xl font-medium text-white">Reports Module Comming Soon</h3>
        <p className="text-gray-400 mt-2 max-w-md mx-auto">This section will contain generative AI summaries spanning weekly and monthly periods, identifying broader crisis trends.</p>
      </div>
    </div>
  );
};

export default Reports;
