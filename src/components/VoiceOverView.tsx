'use client';

import { useState } from 'react';
import { Copy, Check, Play, Pause } from 'lucide-react';

interface VoiceOverViewProps {
  data: {
    script: string;
    timing: { [key: string]: string };
  };
}

export default function VoiceOverView({ data }: VoiceOverViewProps) {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(data.script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Voice Over Script</h3>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7c3aed] transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Script'}
        </button>
      </div>

      {/* Audio Player Mockup */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center hover:bg-[#7c3aed] transition-colors"
          >
            {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
          </button>
          <div className="flex-1">
            <div className="h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
              <div className="h-full bg-[#8B5CF6] rounded-full transition-all duration-300" style={{ width: isPlaying ? '45%' : '0%' }} />
            </div>
            <div className="flex justify-between mt-1 text-xs text-[#999999]">
              <span>{isPlaying ? '0:12' : '0:00'}</span>
              <span>0:30</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-[#666666]">Speed:</span>
          {['1x', '1.25x', '1.5x'].map(speed => (
            <button
              key={speed}
              className="px-3 py-1 text-sm border border-[#E8E8E8] rounded hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-colors"
            >
              {speed}
            </button>
          ))}
        </div>
      </div>

      {/* Script with Timing */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="bg-[#8B5CF6] text-white px-6 py-3">
          <h4 className="font-semibold">Narration Script</h4>
        </div>
        <div className="p-6 space-y-4">
          {Object.entries(data.timing).map(([key, time]) => (
            <div key={key} className="border-l-4 border-[#8B5CF6] pl-4 py-2">
              <div className="text-sm font-mono text-[#8B5CF6] mb-1">{time}</div>
              <p className="text-[#333333] leading-relaxed">
                {key === 'intro' && "Welcome to this amazing destination! This hidden gem offers breathtaking landscapes and unforgettable experiences."}
                {key === 'description' && "From sunrise hikes to local culinary delights, every moment here tells a story worth sharing with fellow travelers."}
                {key === 'highlights' && "Discover unique cultural experiences, adventure activities, and scenic spots that will make your trip truly memorable."}
                {key === 'callToAction' && "If this inspired you, drop a comment below! Share this with your travel buddy and start planning your adventure today."}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#F5F3FF] border border-[#8B5CF6]/20 rounded-xl p-6">
        <h4 className="font-semibold text-[#333333] mb-2">🎙️ Voice Direction Notes:</h4>
        <ul className="space-y-1 text-sm text-[#666666]">
          <li>• Tone: Warm, inviting, and enthusiastic</li>
          <li>• Pace: Moderate (130-150 words per minute)</li>
          <li>• Pause: 1 second between sections</li>
          <li>• Emphasis: Highlight key destination features</li>
        </ul>
      </div>
    </div>
  );
}