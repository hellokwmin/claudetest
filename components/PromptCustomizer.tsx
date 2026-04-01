'use client';

import { useState } from 'react';

interface PromptCustomizerProps {
  onCustomPromptChange: (prompt: string | undefined) => void;
  isLoading: boolean;
}

const DEFAULT_PROMPT = `Based on the following content, generate a professional proposal that:
1. Summarizes the key points and main ideas
2. Provides actionable insights and recommendations
3. Uses clear, professional language
4. Is well-structured with introduction, main sections, and conclusion`;

export default function PromptCustomizer({
  onCustomPromptChange,
  isLoading,
}: PromptCustomizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [useCustom, setUseCustom] = useState(false);

  const handleToggleCustom = () => {
    const newUseCustom = !useCustom;
    setUseCustom(newUseCustom);
    onCustomPromptChange(newUseCustom ? customPrompt : undefined);
  };

  const handlePromptChange = (text: string) => {
    setCustomPrompt(text);
    if (useCustom) {
      onCustomPromptChange(text);
    }
  };

  const handleReset = () => {
    setCustomPrompt('');
    setUseCustom(false);
    onCustomPromptChange(undefined);
  };

  return (
    <div className="w-full">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
        className="w-full px-4 py-3 flex items-center justify-between rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-800 font-medium"
      >
        <span>Customize AI Prompt</span>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>

      {/* Expanded Content */}
      {isOpen && (
        <div className="mt-4 space-y-4 p-4 bg-white/40 rounded-lg border border-white/20">
          {/* Info */}
          <p className="text-sm text-gray-700">
            Customize the AI prompt to control how proposals are generated. Leave empty to use the default.
          </p>

          {/* Default Prompt */}
          <div>
            <p className="text-xs font-medium text-gray-600 mb-2">Default Prompt:</p>
            <div className="bg-gray-100 p-3 rounded text-xs text-gray-700 whitespace-pre-wrap max-h-24 overflow-y-auto">
              {DEFAULT_PROMPT}
            </div>
          </div>

          {/* Custom Prompt */}
          <div>
            <label
              htmlFor="customPrompt"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Custom Prompt (Optional)
            </label>
            <textarea
              id="customPrompt"
              value={customPrompt}
              onChange={(e) => handlePromptChange(e.target.value)}
              disabled={isLoading}
              placeholder="Enter your custom prompt here. Use {length} and {content} as placeholders if needed..."
              className="w-full px-3 py-2 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed text-sm text-gray-900 placeholder-gray-400 resize-none h-24"
            />
          </div>

          {/* Use Custom Toggle */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="useCustom"
              checked={useCustom}
              onChange={handleToggleCustom}
              disabled={isLoading || !customPrompt.trim()}
              className="w-4 h-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <label htmlFor="useCustom" className="text-sm text-gray-700 cursor-pointer">
              Use custom prompt for next generation
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              disabled={isLoading || (!customPrompt && !useCustom)}
              className="px-3 py-2 text-sm bg-gray-300 text-gray-800 rounded hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Reset
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-sm bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors ml-auto"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
