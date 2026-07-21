'use client';

import { useState } from 'react';
import { Copy, Check, Filter } from 'lucide-react';

interface HashtagViewProps {
  data: {
    instagram: string[];
    tiktok: string[];
    twitter: string[];
  };
}

export default function HashtagView({ data }: HashtagViewProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState<'instagram' | 'tiktok' | 'twitter'>('instagram');

  const copyToClipboard = async (platform: string, hashtags: string[]) => {
    await navigator.clipboard.writeText(hashtags.join(' '));
    setCopied(platform);
    setTimeout(() => setCopied(null), 2000);
  };

  const copySingle = async (tag: string) => {
    await navigator.clipboard.writeText(tag);
  };

  const platforms = [
    { id: 'instagram' as const, label: 'Instagram', count: 30, color: '#E4405F' },
    { id: 'tiktok' as const, label: 'TikTok', count: 15, color: '#000000' },
    { id: 'twitter' as const, label: 'Twitter', count: 8, color: '#1DA1F2' },
  ];

  const currentPlatform = platforms.find(p => p.id === activePlatform)!;
  const currentHashtags = data[activePlatform];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333">Hashtags</h3>
        <button
          onClick={() => copyToClipboard(activePlatform, currentHashtags)}
          className="flex items-center gap-2 px-4 py-2 bg-[#FFB700] text-white rounded-lg hover:bg-[#e6a500] transition-colors"
        >
          {copied === activePlatform ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied === activePlatform ? 'Copied!' : `Copy All (${currentHashtags.length})`}
        </button>
      </div>

      {/* Platform Tabs */}
      <div className="flex gap-2">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setActivePlatform(platform.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activePlatform === platform.id
                ? 'text-white shadow-md'
                : 'bg-white text-[#666666] hover:bg-[#F8F7F2] border border-[#E8E8E8]'
            }`}
            style={activePlatform === platform.id ? { backgroundColor: platform.color } : {}}
          >
            {platform.label} ({platform.count})
          </button>
        ))}
      </div>

      {/* Hashtag Cloud */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex flex-wrap gap-3">
          {currentHashtags.map((tag, index) => (
            <button
              key={index}
              onClick={() => copySingle(tag)}
              className="group relative px-4 py-2 bg-[#F8F7F2] hover:bg-[#FFB700]/10 text-[#666666] hover:text-[#FF6B35] rounded-full text-sm font-medium transition-all hover:scale-105"
              title="Click to copy"
            >
              {tag}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#333333] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Click to copy
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-[#E8E8E8]">
          <h4 className="font-semibold text-[#333333] mb-3 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Category Breakdown
          </h4>
          <div className="space-y-2">
            <div>
              <div className="text-sm text-[#666666] mb-1">High Volume</div>
              <div className="flex flex-wrap gap-2">
                {currentHashtags.slice(0, 5).map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-[#2ECC71]/10 text-[#2ECC71] text-xs rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-[#666666] mb-1">Medium Volume</div>
              <div className="flex flex-wrap gap-2">
                {currentHashtags.slice(5, 10).map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-[#3498DB]/10 text-[#3498DB] text-xs rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-[#666666] mb-1">Niche/Trending</div>
              <div className="flex flex-wrap gap-2">
                {currentHashtags.slice(10).map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-[#FF6B35]/10 text-[#FF6B35] text-xs rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}