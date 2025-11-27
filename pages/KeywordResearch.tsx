import React, { useState } from 'react';
import { ToolLayout } from '../components/ToolLayout';
import { Icons } from '../components/Icon';
import { researchKeywords } from '../services/gemini';
import { KeywordResult } from '../types';

export const KeywordResearch: React.FC = () => {
  const [seed, setSeed] = useState('');
  const [results, setResults] = useState<KeywordResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seed.trim()) return;
    setLoading(true);
    try {
      const data = await researchKeywords(seed);
      setResults(data);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch keywords');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Keyword Research"
      description="Discover high-potential keywords with AI-estimated difficulty and search volume."
      icon={<Icons.Keywords size={24} />}
    >
      <div className="p-6 space-y-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="Enter a seed keyword (e.g., 'digital marketing')"
            className="flex-1 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg shadow-sm transition-colors disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>

        {results.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Keyword</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Volume (Est.)</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Difficulty</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Intent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {results.map((k, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{k.keyword}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{k.volume}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${k.difficulty === 'Low' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          k.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                        {k.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400 capitalize">{k.intent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && results.length === 0 && seed && (
          <div className="text-center py-12 text-slate-500">
            No keywords found. Try a different seed term.
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
