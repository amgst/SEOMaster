import React from 'react';

interface ToolLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ title, description, children, icon }) => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
            {icon}
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400 ml-12">{description}</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        {children}
      </div>

      {/* Ad Space Placeholder */}
      <div className="mt-8 p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg flex items-center justify-center h-24 bg-slate-50 dark:bg-slate-800/50">
        <span className="text-slate-400 text-sm font-medium">Advertisement Space</span>
      </div>
    </div>
  );
};
