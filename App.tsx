import React, { useState } from 'react';
import { ViewMode } from './types';
import { AI_DATA_2025 } from './data';
import TrendBanner from './components/TrendBanner';
import CompanyCard from './components/CompanyCard';
import TimelineView from './components/TimelineView';
import { Icon } from './components/Icon';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.GRID);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                <Icon name="Sparkles" className="text-indigo-400" size={24} />
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white">
                AI Horizon <span className="text-indigo-400">2025</span>
              </h1>
            </div>
            <p className="text-slate-400 text-lg max-w-2xl">
              探索2025年七大科技巨头在大模型领域的突破性进展与战略布局。
            </p>
          </div>

          {/* View Toggle */}
          <div className="bg-slate-800/80 p-1 rounded-lg flex border border-slate-700 backdrop-blur-md">
            <button
              onClick={() => setViewMode(ViewMode.GRID)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === ViewMode.GRID
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Icon name="Grid" size={16} />
              公司视图
            </button>
            <button
              onClick={() => setViewMode(ViewMode.TIMELINE)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === ViewMode.TIMELINE
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Icon name="Calendar" size={16} />
              时间轴
            </button>
          </div>
        </header>

        {/* Trends Summary - Always Visible but compact */}
        <TrendBanner />

        {/* Main Content Area */}
        <main className="min-h-[600px]">
          {viewMode === ViewMode.GRID ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {AI_DATA_2025.map((company) => (
                <CompanyCard key={company.id} data={company} />
              ))}
            </div>
          ) : (
            <TimelineView />
          )}
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© 2025 AI Horizon Review. Generated based on provided research data.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;