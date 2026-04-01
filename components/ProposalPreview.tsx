'use client';

import { useState } from 'react';

interface ProposalPreviewProps {
  content: string;
  url: string;
  onBack: () => void;
}

export default function ProposalPreview({
  content,
  url,
  onBack,
}: ProposalPreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'proposal.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="glass p-8 rounded-2xl shadow-xl">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Generated Proposal
            </h2>
            <p className="text-sm text-gray-600 truncate">
              From: <a href={url} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:underline">
                {url}
              </a>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center gap-2"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center gap-2"
          >
            Download
          </button>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all flex items-center gap-2 ml-auto"
          >
            Back
          </button>
        </div>

        {/* Content */}
        <div className="bg-white/60 rounded-lg p-6 max-h-96 overflow-y-auto border border-white/20">
          <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-800 font-sans leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
