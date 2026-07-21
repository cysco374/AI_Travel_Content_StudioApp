'use client';

interface Tab {
  id: string;
  label: string;
  icon: string;
  color: string;
}

interface ContentTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs: Tab[] = [
  { id: 'thread', label: 'Thread', icon: '🧵', color: '#1DA1F2' },
  { id: 'reelScript', label: 'Reel Script', icon: '🎬', color: '#E4405F' },
  { id: 'storyboard', label: 'Storyboard', icon: '📋', color: '#FF6B35' },
  { id: 'caption', label: 'Caption', icon: '💬', color: '#25D366' },
  { id: 'hashtag', label: 'Hashtag', icon: '#️⃣', color: '#FFB700' },
  { id: 'voiceOver', label: 'Voice Over', icon: '🎙️', color: '#8B5CF6' },
  { id: 'imagePrompt', label: 'Image Prompt', icon: '🎨', color: '#EC4899' },
  { id: 'videoPrompt', label: 'Video Prompt', icon: '📹', color: '#06B6D4' },
];

export default function ContentTabs({ activeTab, onTabChange }: ContentTabsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] overflow-hidden">
      <div className="flex overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-4 sm:px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-[#FF6B35] text-[#FF6B35] bg-[#FF6B35]/5'
                : 'border-transparent text-[#666666] hover:text-[#333333] hover:bg-[#F8F7F2]'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}