import React from 'react';
import { CompanyData } from '../types';
import { Icon } from './Icon';

interface CompanyCardProps {
  data: CompanyData;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ data }) => {
  // Extract base color for dynamic styling logic if needed, 
  // currently relying on pre-computed classes in data.ts for simplicity & performance.
  
  return (
    <div className={`relative overflow-hidden rounded-2xl border bg-slate-900/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${data.colorClass.replace('text-', 'border-').split(' ')[1]} border-opacity-20`}>
      {/* Header */}
      <div className={`p-5 border-b border-slate-800/50 flex flex-col gap-2`}>
        <div className="flex justify-between items-start">
          <h3 className={`text-xl font-bold tracking-tight ${data.colorClass.split(' ')[0]}`}>
            {data.name}
          </h3>
          {/* Decorative generic logo icon based on company for visual flair */}
          <Icon name="Zap" className={`${data.colorClass.split(' ')[0]} opacity-50`} size={20} />
        </div>
        <p className="text-sm text-slate-400 line-clamp-2 h-10 leading-relaxed">
          {data.description}
        </p>
      </div>

      {/* Events List */}
      <div className="p-5">
        <div className="space-y-4">
          {data.releases.map((release, idx) => (
            <div key={idx} className="relative pl-4 border-l-2 border-slate-700 hover:border-slate-500 transition-colors">
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-700 ring-4 ring-slate-900"></div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-mono text-slate-500">{release.date}</span>
                <h4 className="text-sm font-semibold text-slate-200">{release.title}</h4>
                {release.description && (
                  <p className="text-xs text-slate-400 mt-1">{release.description}</p>
                )}
                {release.tags && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {release.tags.map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;