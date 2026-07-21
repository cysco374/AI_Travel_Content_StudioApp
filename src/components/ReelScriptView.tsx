'use client';

import { useState } from 'react';
import { Copy, Check, Play } from 'lucide-react';

interface ReelScriptViewProps {
  data: { scenes: { time: string; description: string }[] };
}

export default function ReelScriptView({ data }: ReelScriptViewProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    const text = data.scenes.map(s => `${s.time}\n${s.description}`).join('\n\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Reel Script (15-30 seconds)</h3>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-[#E4405F] text-white rounded-lg hover:bg-[#c73550] transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Script'}
        </button>
      </div>

      <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="bg-[#E4405F] text-white px-6 py-3 flex items-center gap-2">
          <Play className="w-5 h-5" />
          <span className="font-semibold">Instagram Reels / TikTok Script</span>
        </div>
        <div className="p-6 space-y-4">
          {data.scenes.map((scene, index) => (
            <div key={index} className="flex gap-4 p-4 bg-[#F8F7F2] rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg bg-[#E4405F] text-white flex flex-col items-center justify-center text-xs font-bold">
                  <span>{scene.time.split('-')[0].replace('[', '')}</span>
                  <span className="text-[10px]">START</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="text-sm font-mono text-[#E4405F] mb-1">{scene.time}</div>
                <p className="text-[#333333] leading-relaxed">{scene.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#FFF5F5] border border-[#E4405F]/20 rounded-xl p-6">
        <h4 className="font-semibold text-[#333333] mb-2">💡 Pro Tips for This Script:</h4>
        <ul className="space-y-1 text-sm text-[#666666]">
          <li>• Hook viewers in the first 3 seconds with the opening shot</li>
          <li>• Use text overlays for key messages</li>
          <li>• Add trending audio for better reach</li>
          <li>• End with a clear call-to-action</li>
        </ul>
      </div>
    </div>
  );
}