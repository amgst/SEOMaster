import React from 'react';
import { SeoTool } from '../types';

interface DashboardProps {
  tools: SeoTool[];
  onNavigate: (path: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ tools, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome to SeoMaster AI</h1>
        <p className="text-slate-600 dark:text-slate-400">Select a tool to start optimizing your content and technical SEO.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              onClick={() => onNavigate(tool.path)}
              className="flex flex-col text-left p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:border-brand-500 dark:hover:border-brand-500 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-lg flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4 group-hover:scale-110 transition-transform">
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{tool.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{tool.description}</p>
            </button>
          );
        })}
      </div>
      
      {/* Promo Section */}
      <div className="mt-12 bg-gradient-to-r from-brand-600 to-indigo-700 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
        <div className="mb-6 md:mb-0 md:mr-6">
           <h2 className="text-2xl font-bold mb-2">Upgrade to Pro</h2>
           <p className="text-brand-100">Get unlimited access to advanced AI models, bulk processing, and API access.</p>
        </div>
        <button className="px-6 py-3 bg-white text-brand-700 font-bold rounded-lg hover:bg-brand-50 transition-colors shadow-lg">
          View Pricing
        </button>
      </div>
    </div>
  );
};
