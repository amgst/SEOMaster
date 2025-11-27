import React, { useState } from 'react';
import { ToolLayout } from '../components/ToolLayout';
import { Icons } from '../components/Icon';
import { generateMetaTags } from '../services/gemini';
import { MetaTagsResult } from '../types';

export const MetaTags: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<MetaTagsResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await generateMetaTags(input);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert('Generation failed.');
    } finally {
      setLoading(false);
    }
  };

  const CodeBlock = ({ label, content }: { label: string, content: string }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <button 
          onClick={() => navigator.clipboard.writeText(content)}
          className="text-brand-600 hover:text-brand-700 dark:text-brand-400 text-xs"
        >
          Copy HTML
        </button>
      </div>
      <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-600 dark:text-slate-400 overflow-x-auto">
        {content}
      </div>
    </div>
  );

  return (
    <ToolLayout
      title="Meta Tag Generator"
      description="Generate perfectly optimized Title, Description, and Keyword tags for any topic or URL."
      icon={<Icons.Meta size={24} />}
    >
      <div className="p-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Website URL or Topic
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., 'Best Coffee Shops in NY' or 'https://example.com'"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !input}
            className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg shadow-sm transition-colors disabled:opacity-50"
          >
            {loading ? 'Generating Tags...' : 'Generate Meta Tags'}
          </button>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/50">
            <h4 className="flex items-center space-x-2 text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
              <Icons.Alert size={16} />
              <span>SEO Pro Tip</span>
            </h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Keep titles under 60 characters and descriptions under 160 characters to avoid truncation in search results.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {result ? (
            <>
              <div className="space-y-4">
                 <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">Preview</h3>
                    <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900">
                        <div className="text-[#1a0dab] dark:text-[#8ab4f8] text-xl truncate hover:underline cursor-pointer">
                            {result.title}
                        </div>
                        <div className="text-[#006621] dark:text-[#bdc1c6] text-sm truncate">
                           www.yourwebsite.com › page
                        </div>
                        <div className="text-[#545454] dark:text-[#bdc1c6] text-sm mt-1 line-clamp-2">
                            {result.description}
                        </div>
                    </div>
                 </div>

                 <CodeBlock 
                   label="Title Tag" 
                   content={`<title>${result.title}</title>`} 
                 />
                 <CodeBlock 
                   label="Meta Description" 
                   content={`<meta name="description" content="${result.description}">`} 
                 />
                 <CodeBlock 
                   label="Meta Keywords" 
                   content={`<meta name="keywords" content="${result.keywords.join(', ')}">`} 
                 />
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[300px] border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
               <Icons.Meta size={48} className="mb-4 opacity-50" />
               <p>Enter a topic to generate tags</p>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
};
