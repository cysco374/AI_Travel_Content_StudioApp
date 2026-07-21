'use client';

import { useState } from 'react';
import { Copy, Check, Maximize2 } from 'lucide-react';

interface StoryboardViewProps {
  data: { frames: { time: string; description: string }[] };
}

export default function StoryboardView({ data }: StoryboardViewProps) {
  const [copied, setCopied] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState<number | null>(null);

  const copyToClipboard = async () => {
    const text = data.frames.map(f => `${f.time}\n${f.description}`).join('\n\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Storyboard</h3>
        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#e85d2f] transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Storyboard'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-[#E8E8E8] text-[#666666] rounded-lg hover:bg-[#F8F7F2] transition-colors">
            <Maximize2 className="w-4 h-4" />
            Full Screen
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.frames.map((frame, index) => (
          <div
            key={index}
            onClick={() => setSelectedFrame(selectedFrame === index ? null : index)}
            className={`bg-white border-2 rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg ${
              selectedFrame === index ? 'border-[#FF6B35] shadow-lg' : 'border-[#E8E8E8]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-mono text-[#FF6B35] font-semibold">Frame {index + 1}</span>
              <span className="px-2 py-1 bg-[#FF6B35]/10 text-[#FF6B35] text-xs rounded-full font-medium">
                {frame.time}
              </span>
            </div>

            <div className="aspect-video bg-gradient-to-br from-[#F8F7F2] to-[#E8E8E8] rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">🎬</div>
                <p className="text-sm text-[#999999]">Scene Preview</p>
              </div>
            </div>

            <p className="text-[#333333] text-sm leading-relaxed">{frame.description}</p>

            {selectedFrame === index && (
              <div className="mt-4 pt-4 border-t border-[#E8E8E8] space-y-2">
                <div className="text-xs text-[#999999]">
                  <strong>Camera:</strong> Static shot with gentle pan
                </div>
                <div className="text-xs text-[#999999]">
                  <strong>Movement:</strong> Slow dolly-in
                </div>
                <div className="text-xs text-[#999999]">
                  <strong>Overlay:</strong> Scene title text
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}