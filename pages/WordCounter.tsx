import React, { useState, useEffect } from 'react';
import { ToolLayout } from '../components/ToolLayout';
import { Icons } from '../components/Icon';

export const WordCounter: React.FC = () => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    words: 0,
    chars: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0
  });

  useEffect(() => {
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const chars = text.length;
    const sentences = text.split(/[.!?]+/).filter(x => x.trim().length > 0).length;
    const paragraphs = text.split(/\n+/).filter(x => x.trim().length > 0).length;
    const readingTime = Math.ceil(words / 200); // Avg reading speed 200 wpm

    setStats({ words, chars, sentences, paragraphs, readingTime });
  }, [text]);

  const StatCard = ({ label, value, icon: Icon }: { label: string, value: number, icon: any }) => (
    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
      <div className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-sm text-brand-600 dark:text-brand-400">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{label}</p>
      </div>
    </div>
  );

  return (
    <ToolLayout
      title="Word Counter"
      description="Real-time analysis of word count, character count, and reading time estimate."
      icon={<Icons.WordCount size={24} />}
    >
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <StatCard label="Words" value={stats.words} icon={Icons.Text} />
          <StatCard label="Chars" value={stats.chars} icon={Icons.Code} />
          <StatCard label="Sentences" value={stats.sentences} icon={Icons.Text} />
          <StatCard label="Paragraphs" value={stats.paragraphs} icon={Icons.Text} />
          <StatCard label="Min Read" value={stats.readingTime} icon={Icons.Dashboard} />
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here to analyze..."
          className="w-full h-96 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none text-lg leading-relaxed"
        />
        
        <div className="flex justify-end mt-4">
           <button 
             onClick={() => setText('')}
             className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
           >
             Clear Text
           </button>
        </div>
      </div>
    </ToolLayout>
  );
};
