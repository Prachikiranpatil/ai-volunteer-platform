import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, trend, colorClass }) => {
  return (
    <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
      <div 
        className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity ${colorClass}`}
      ></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-gray-400 font-medium text-sm tracking-wide uppercase">{title}</h3>
          <div className="text-3xl font-bold text-white mt-2 flex items-baseline gap-2">
            {value}
            {trend && (
              <span className={`text-xs font-medium ${trend.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trend.value}
              </span>
            )}
          </div>
        </div>
        
        <div className={`p-3 rounded-xl ${colorClass.replace('bg-', 'bg-opacity-20 text-').replace('from-', 'bg-gradient-to-br text-white ')}`}>
          <Icon size={24} />
        </div>
      </div>
      
      {subtitle && (
        <p className="text-sm text-gray-500">{subtitle}</p>
      )}
    </div>
  );
};

export default StatCard;
