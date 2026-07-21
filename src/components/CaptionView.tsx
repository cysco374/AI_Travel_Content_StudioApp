'use client';

import { useState } from 'react';
import { Copy, Check, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';

interface CaptionViewProps {
  data: {
    instagram: string;
    tiktok: string;
    youtube: string;
    linkedin: string;
  };
}

export default function CaptionView({ data }: CaptionViewProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState<'instagram' | 'tiktok' | 'youtube' | 'linkedin'>('instagram');

  const copyToClipboard = async (platform: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(platform);
    setTimeout(() => setCopied(null), 2000);
  };

  const platforms = [
    { id: 'instagram' as const, label: 'Instagram', icon: Instagram, color: '#E4405F', charLimit: 2200 },
    { id: 'tiktok' as const, label: 'TikTok', icon: Twitter, color: '#000000', charLimit: 150 },
    { id: 'youtube' as const, label: 'YouTube', icon: Youtube, color: '#FF0000', charLimit: 5000 },
    { id: 'linkedin' as const, label: 'LinkedIn', icon: Linkedin, color: '#0077B5', charLimit: 3000 },
  ];

  const currentPlatform = platforms.find(p => p.id === activePlatform)!;
  const currentText = data[activePlatform];
  const charCount = currentText.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Social Media Captions</h3>
      </div>

      {/* Platform Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <button
              key={platform.id}
              onClick={() => setActivePlatform(platform.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activePlatform === platform.id
                  ? 'text-white shadow-md'
                  : 'bg-white text-[#666666] hover:bg-[#F8F7F2] border border-[#E8E8E8]'
              }`}
              style={activePlatform === platform.id ? { backgroundColor: platform.color } : {}}
            >
              <Icon className="w-4 h-4" />
              {platform.label}
            </button>
          );
        })}
      </div>

      {/* Caption Editor */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#F8F7F2] border-b border-[#E8E8E8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: currentPlatform.color }}
            >
              <currentPlatform.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[#333333]">{currentPlatform.label} Caption</h4>
              <p className="text-xs text-[#999999]">{charCount} / {currentPlatform.charLimit} characters</p>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard(activePlatform, currentText)}
            className="flex items-center gap-2 px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#e85d2f] transition-colors"
          >
            {copied === activePlatform ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied === activePlatform ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div className="p-6">
          <textarea
            value={currentText}
            onChange={(e) => {}}
            className="w-full h-64 p-4 border border-[#E8E8E8] rounded-lg resize-none focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 font-mono text-sm"
            readOnly
          />
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full $                  {charCount <= currentPlatform.charLimit ? 'bg-[#2ECC71]' : 'bg-[#E74C3C]'}`} />
                <span className="text-sm text-[#666666]">
                  {charCount <= currentPlatform.charLimit ? 'Within limit' : 'Over limit'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}