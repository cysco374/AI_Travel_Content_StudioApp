'use client';

import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface VideoPromptViewProps {
  data: {
    brief: string;
    sceneBreakdown: string;
    visualElements: string[];
    musicRecommendations: string;
    productionNotes: string;
  };
}

interface Section {
  title: string;
  content: string | string[];
  color: string;
  icon: string;
}

export default function VideoPromptView({ data }: VideoPromptViewProps) {
  const [copied, setCopied] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['brief', 'scenes']);

  const copyToClipboard = async () => {
    const fullPrompt = `${data.brief}\n\nSCENE BREAKDOWN:\n${data.sceneBreakdown}\n\nVISUAL ELEMENTS:\n${data.visualElements.map(e => `• ${e}`).join('\n')}\n\nMUSIC:\n${data.musicRecommendations}\n\nPRODUCTION NOTES:\n${data.productionNotes}`;
    await navigator.clipboard.writeText(fullPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const sections: Section[] = [
    { title: 'Project Brief', content: data.brief, color: '#004E89', icon: '📋' },
    { title: 'Scene Breakdown', content: data.sceneBreakdown, color: '#FF6B35', icon: '🎬' },
    { title: 'Visual Elements Checklist', content: data.visualElements, color: '#2ECC71', icon: '✅' },
    { title: 'Music & Sound Design', content: data.musicRecommendations, color: '#8B5CF6', icon: '🎵' },
    { title: 'Production Notes', content: data.productionNotes, color: '#FFB700', icon: '📝' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Video Production Brief</h3>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-[#06B6D4] text-white rounded-lg hover:bg-[#0891b2] transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Full Brief'}
        </button>
      </div>

      {/* Brief Summary */}
      <div className="bg-gradient-to-r from-[#004E89] to-[#06B6D4] text-white rounded-xl p-6">
        <h4 className="font-semibold text-lg mb-2">📹 Video Project Overview</h4>
        <p className="text-white/90 leading-relaxed">{data.brief}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Duration: 30-60s</span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Style: Cinematic</span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Aspect: 9:16 / 16:9</span>
        </div>
      </div>

      {/* Expandable Sections */}
      <div className="space-y-3">
        {sections.map((section) => (
          <div key={section.title} className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#F8F7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{section.icon}</span>
                <span className="font-semibold text-[#333333]">{section.title}</span>
              </div>
              {expandedSections.includes(section.title) ? (
                <ChevronUp className="w-5 h-5 text-[#999999]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#999999]" />
              )}
            </button>

            {expandedSections.includes(section.title) && (
              <div className="px-6 pb-6 border-t border-[#E8E8E8]">
                <div className="pt-4">
                  {Array.isArray(section.content) ? (
                    <ul className="space-y-2">
                      {section.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-[#666666]">
                          <span className="text-[#2ECC71] mt-1">☐</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="bg-[#F8F7F2] rounded-lg p-4">
                      <p className="text-[#333333] whitespace-pre-wrap leading-relaxed font-mono text-sm">
                        {section.content}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-[#E0F7FA] border border-[#06B6D4]/20 rounded-xl p-6">
        <h4 className="font-semibold text-[#333333] mb-2">📋 Production Checklist:</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#666666]">
          <div className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 text-[#06B6D4]" />
            <span>Schedule golden hour shoot</span>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 text-[#06B6D4]" />
            <span>Secure filming permits</span>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 text-[#06B6D4]" />
            <span>Book local guide/talent</span>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 text-[#06B6D4]" />
            <span>Prepare equipment list</span>
          </div>
        </div>
      </div>
    </div>
  );
}