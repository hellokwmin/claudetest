'use client';

import { FormEvent, useState } from 'react';

interface InputSectionProps {
  onGenerate: (url: string, length: 'short' | 'medium' | 'long') => void;
  isLoading: boolean;
}

export default function InputSection({ onGenerate, isLoading }: InputSectionProps) {
  const [url, setUrl] = useState('');
  const [length, setLength] = useState<'short' | 'medium' | 'long'>('medium');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (url.trim()) {
      onGenerate(url, length);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div className="glass p-8 rounded-2xl shadow-xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Proposal Generator
          </h1>
          <p className="text-gray-600">
            Transform any URL into a professional proposal with AI
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* URL Input */}
          <div>
            <label
              htmlFor="url"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              URL
            </label>
            <input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed placeholder-gray-400 text-gray-900"
            />
          </div>

          {/* Length Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Proposal Length
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['short', 'medium', 'long'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLength(option)}
                  disabled={isLoading}
                  className={`py-3 px-4 rounded-lg font-medium capitalize transition-all ${
                    length === option
                      ? 'bg-gray-800 text-white shadow-lg'
                      : 'bg-white/40 text-gray-700 border border-white/20 hover:bg-white/60'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className="w-full py-3 px-4 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate Proposal'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
