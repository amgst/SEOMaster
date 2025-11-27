import React, { useState } from 'react';
import { ToolLayout } from '../components/ToolLayout';
import { Icons } from '../components/Icon';
import { rewriteArticle } from '../services/gemini';

export const ArticleRewriter: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState('professional');

  const handleRewrite = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const result = await rewriteArticle(input, tone);
      setOutput(result);
    } catch (e) {
      console.error(e);
      alert('Error communicating with AI service. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <ToolLayout
      title="Article Rewriter"
      description="Rewrite articles using advanced AI to improve uniqueness and SEO value while maintaining original meaning."
      icon={<Icons.Rewriter size={24} />}
    >
      <div className="p-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Original Content
            </label>
            <select 
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="text-xs border-slate-200 dark:border-slate-700 rounded-md bg-transparent text-slate-600 dark:text-slate-400"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="creative">Creative</option>
              <option value="academic">Academic</option>
            </select>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-80 p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
            placeholder="Paste your article here..."
          />
          <button
            onClick={handleRewrite}
            disabled={loading || !input}
            className={`w-full py-3 rounded-lg font-medium text-white shadow-sm transition-all ${
              loading || !input
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-brand-600 hover:bg-brand-700 hover:shadow-md'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center space-x-2">
                <Icons.Refresh className="animate-spin" size={18} />
                <span>Rewriting...</span>
              </span>
            ) : (
              'Rewrite Article'
            )}
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center h-[26px]"> {/* Height matching label+select above */}
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Rewritten Output
            </label>
            {output && (
              <button 
                onClick={copyToClipboard}
                className="text-xs flex items-center space-x-1 text-brand-600 hover:text-brand-700 dark:text-brand-400"
              >
                <Icons.Copy size={14} />
                <span>Copy</span>
              </button>
            )}
          </div>
          <div className={`w-full h-80 p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 overflow-y-auto ${!output && 'flex items-center justify-center text-slate-400'}`}>
            {output ? (
              <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap text-sm leading-relaxed">
                {output}
              </div>
            ) : (
              <p>Output will appear here...</p>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
