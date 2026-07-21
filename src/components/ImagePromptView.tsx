'use client';

import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';

interface ImagePromptViewProps {
  data: { prompts: string[] };
}

const promptStyles = ['Cinematic Wide Shot', 'Close-Up Detail', 'Vintage Film', 'Drone Perspective', 'Lifestyle/People'];

export default function ImagePromptView({ data }: ImagePromptViewProps) {
  const [copied, setCopied] = useState<number | null>(null);

  const copyToClipboard = async (index: number, prompt: string) => {
    await navigator.clipboard.writeText(prompt);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">AI Image Prompts</h3>
        <p className="text-sm text-[#999999]">Use with Midjourney, DALL-E, or Stable Diffusion</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {data.prompts.map((prompt, index) => (
          <div key={index} className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-[#F8F7F2] to-[#E8E8E8] flex items-center justify-center">
              <div className="text-center p-6">
                <div className="text-5xl mb-3">🎨</div>
                <p className="text-sm text-[#999999]">Prompt {index + 1} Preview</p>
                <p className="text-xs text-[#CCCCCC] mt-1">{promptStyles[index] || 'Custom Style'}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-[#EC4899]/10 text-[#EC4899] text-xs rounded-full font-medium">
                  {promptStyles[index] || 'Custom'}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(index, prompt)}
                    className="flex items-center gap-1 px-3 py-1 bg-[#EC4899] text-white text-sm rounded-lg hover:bg-[#d94a8a] transition-colors"
                  >
                    {copied === index ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied === index ? 'Copied!' : 'Copy'}
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1 border border-[#E8E8E8] text-[#666666] text-sm rounded-lg hover:bg-[#F8F7F2] transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Use
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#666666] leading-relaxed font-mono bg-[#F8F7F2] p-3 rounded-lg">
                {prompt}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#FDF2F8] border border-[#EC4899]/20 rounded-xl p-6">
        <h4 className="font-semibold text-[#333333] mb-2">🎨 Tips for Best Results:</h4>
        <ul className="space-y-1 text-sm text-[#666666]">
          <li>• Use descriptive adjectives for mood and lighting</li>
          <li>• Specify camera type and lens for photography style</li>
          <li>• Include resolution and quality keywords (4K, professional, etc.)</li>
          <li>• Experiment with different styles for variety</li>
        </ul>
      </div>
    </div>
  );
}