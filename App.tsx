import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Icons } from './components/Icon';
import { SeoTool, User } from './types';
import { Dashboard } from './pages/Dashboard';
import { ArticleRewriter } from './pages/ArticleRewriter';
import { KeywordResearch } from './pages/KeywordResearch';
import { MetaTags } from './pages/MetaTags';
import { WordCounter } from './pages/WordCounter';

// Router Helper
const useHashLocation = () => {
  const [loc, setLoc] = useState(window.location.hash.replace('#', '') || '/');
  useEffect(() => {
    const handler = () => setLoc(window.location.hash.replace('#', '') || '/');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  return loc;
};

const TOOLS: SeoTool[] = [
  {
    id: 'rewriter',
    name: 'Article Rewriter',
    description: 'Intelligent AI rewriting for unique content.',
    icon: Icons.Rewriter,
    path: '/rewriter',
    category: 'content'
  },
  {
    id: 'keywords',
    name: 'Keyword Research',
    description: 'Find high-value keywords and competition data.',
    icon: Icons.Keywords,
    path: '/keywords',
    category: 'research'
  },
  {
    id: 'meta',
    name: 'Meta Tag Generator',
    description: 'Create optimized titles and descriptions.',
    icon: Icons.Meta,
    path: '/meta',
    category: 'technical'
  },
  {
    id: 'wordcount',
    name: 'Word Counter',
    description: 'Analyze text length and reading time.',
    icon: Icons.WordCount,
    path: '/wordcount',
    category: 'content'
  },
  // Add placeholder for Plagiarism which acts as a "coming soon" or link to external in this demo if needed, 
  // but to keep it clean I'll stick to the fully implemented ones in the sidebar list.
];

export default function App() {
  const currentPath = useHashLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Theme Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  const handleLogin = () => {
    // Mock Login
    setUser({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://picsum.photos/200',
      plan: 'free'
    });
    navigate('/');
  };

  const renderContent = () => {
    switch (currentPath) {
      case '/':
        return <Dashboard tools={TOOLS} onNavigate={navigate} />;
      case '/rewriter':
        return <ArticleRewriter />;
      case '/keywords':
        return <KeywordResearch />;
      case '/meta':
        return <MetaTags />;
      case '/wordcount':
        return <WordCounter />;
      case '/login':
        return (
          <div className="max-w-md mx-auto mt-20 p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-center mb-6 text-slate-900 dark:text-white">Sign In</h2>
            <div className="space-y-4">
              <button onClick={handleLogin} className="w-full py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                 <span>Login with Google</span>
              </button>
              <button onClick={handleLogin} className="w-full py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                 <span>Login with Facebook</span>
              </button>
              <button onClick={handleLogin} className="w-full py-3 px-4 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                 <span>Login with Twitter</span>
              </button>
            </div>
            <p className="mt-6 text-center text-sm text-slate-500">
               By logging in, you agree to our Terms of Service.
            </p>
          </div>
        );
      default:
        return <Dashboard tools={TOOLS} onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-950 overflow-hidden">
      <Sidebar 
        tools={TOOLS} 
        currentPath={currentPath} 
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400"
          >
            <Icons.Menu size={24} />
          </button>

          <div className="flex-1 px-4 md:px-8">
             {/* Search Bar could go here */}
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              {darkMode ? <Icons.Sun size={20} /> : <Icons.Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
