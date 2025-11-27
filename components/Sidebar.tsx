import React from 'react';
import { Icons } from './Icon';
import { SeoTool } from '../types';

interface SidebarProps {
  tools: SeoTool[];
  currentPath: string;
  onNavigate: (path: string) => void;
  isOpen: boolean;
  onClose: () => void;
  user: any;
}

export const Sidebar: React.FC<SidebarProps> = ({ tools, currentPath, onNavigate, isOpen, onClose, user }) => {
  const categories = {
    content: tools.filter(t => t.category === 'content'),
    research: tools.filter(t => t.category === 'research'),
    technical: tools.filter(t => t.category === 'technical'),
  };

  const renderNavItem = (tool: SeoTool) => {
    const Icon = tool.icon;
    const isActive = currentPath === tool.path;
    return (
      <button
        key={tool.id}
        onClick={() => {
          onNavigate(tool.path);
          if (window.innerWidth < 768) onClose();
        }}
        className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
          isActive 
            ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300' 
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
        }`}
      >
        <Icon size={18} />
        <span>{tool.name}</span>
      </button>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:relative ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-2 text-brand-600 dark:text-brand-400">
              <Icons.Dashboard size={24} />
              <span className="text-xl font-bold tracking-tight">SeoMaster AI</span>
            </div>
            <button className="ml-auto md:hidden text-slate-500" onClick={onClose}>
              <Icons.Close size={20} />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
            <div>
              <button 
                onClick={() => onNavigate('/')}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm font-medium rounded-lg mb-2 ${
                  currentPath === '/' 
                   ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300' 
                   : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                <Icons.Dashboard size={18} />
                <span>Dashboard</span>
              </button>
            </div>

            <div>
              <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Content Tools</h3>
              <div className="space-y-1">
                {categories.content.map(renderNavItem)}
              </div>
            </div>

            <div>
              <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Research</h3>
              <div className="space-y-1">
                {categories.research.map(renderNavItem)}
              </div>
            </div>

            <div>
              <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Technical</h3>
              <div className="space-y-1">
                {categories.technical.map(renderNavItem)}
              </div>
            </div>
          </div>

          {/* User Profile Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            {user ? (
              <div className="flex items-center space-x-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('/login')}
                className="w-full flex items-center justify-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <Icons.User size={16} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};