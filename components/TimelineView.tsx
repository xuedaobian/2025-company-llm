import React, { useMemo } from 'react';
import { AI_DATA_2025 } from '../data';
import { TimelineItem } from '../types';

const TimelineView: React.FC = () => {
  // Flatten data into a single timeline array
  const timelineData = useMemo(() => {
    const items: TimelineItem[] = [];
    AI_DATA_2025.forEach(company => {
      company.releases.forEach(release => {
        items.push({
          companyId: company.id,
          companyName: company.name,
          colorClass: company.colorClass,
          release
        });
      });
    });
    // Sort by monthOrder
    return items.sort((a, b) => a.release.monthOrder - b.release.monthOrder);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto py-8">
      {/* Central Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-slate-800 via-indigo-900/50 to-slate-800"></div>

      <div className="space-y-12">
        {timelineData.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          
          // Color extraction for borders/text
          const textColor = item.colorClass.split(' ')[0];
          
          return (
            <div key={idx} className={`relative flex flex-col md:flex-row items-center ${isLeft ? 'md:flex-row-reverse' : ''} group`}>
              
              {/* Spacer for Desktop */}
              <div className="hidden md:block w-1/2"></div>
              
              {/* Dot on Line */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-slate-600 group-hover:border-white transition-colors z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>

              {/* Content Card */}
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] ml-12 md:ml-0 md:px-8">
                <div className={`p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur hover:border-slate-600 transition-all group-hover:shadow-lg duration-300`}>
                  
                  {/* Header: Date & Company */}
                  <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-2">
                    <span className="font-mono text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
                      {item.release.date}
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider ${textColor}`}>
                      {item.companyName}
                    </span>
                  </div>

                  {/* Body */}
                  <h3 className="text-base font-bold text-slate-100 mb-1">
                    {item.release.title}
                  </h3>
                  {item.release.description && (
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      {item.release.description}
                    </p>
                  )}

                  {/* Tags */}
                  {item.release.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.release.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineView;