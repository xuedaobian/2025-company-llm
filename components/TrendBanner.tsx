import React from 'react';
import { TRENDS } from '../data';
import { Icon } from './Icon';

const TrendBanner: React.FC = () => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
        <Icon name="Layers" className="text-indigo-400" />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          2025 行业核心趋势
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {TRENDS.map((trend, idx) => (
          <div 
            key={idx} 
            className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl hover:bg-slate-800 transition-colors duration-300 backdrop-blur-sm group"
          >
            <div className="mb-3 p-2 w-fit rounded-lg bg-slate-700/50 text-indigo-400 group-hover:text-indigo-300 group-hover:scale-110 transition-all">
              <Icon name={trend.icon} size={24} />
            </div>
            <h3 className="text-sm font-bold text-slate-200 mb-1">{trend.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{trend.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendBanner;