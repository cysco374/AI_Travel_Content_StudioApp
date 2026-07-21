'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Share2, Save } from 'lucide-react';
import DestinationInput from '@/components/DestinationInput';
import LoadingState from '@/components/LoadingState';
import ContentTabs from '@/components/ContentTabs';
import ThreadView from '@/components/ThreadView';
import ReelScriptView from '@/components/ReelScriptView';
import StoryboardView from '@/components/StoryboardView';
import CaptionView from '@/components/CaptionView';
import HashtagView from '@/components/HashtagView';
import VoiceOverView from '@/components/VoiceOverView';
import ImagePromptView from '@/components/ImagePromptView';
import VideoPromptView from '@/components/VideoPromptView';
import ExportModal from '@/components/ExportModal';

type TabId = 'thread' | 'reelScript' | 'storyboard' | 'caption' | 'hashtag' | 'voiceOver' | 'imagePrompt' | 'videoPrompt';

export default function GeneratePage() {
  const [generatedData, setGeneratedData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<TabId>('thread');
  const [isGenerating, setIsGenerating] = useState(false);
  const [destination, setDestination] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const handleGenerate = async (data: any) => {
    setGeneratedData(data);
    setActiveTab('thread');
  };

  const handleDestinationSubmit = (formData: { destination: string }) => {
    setDestination(formData.destination);
    setIsGenerating(true);
  };

  const handleLoadingComplete = (data: any) => {
    setGeneratedData(data);
    setIsGenerating(false);
  };

  if (isGenerating) {
    return <LoadingState destination={destination} onComplete={handleLoadingComplete} />;
  }

  if (!generatedData) {
    return <DestinationInput onGenerate={handleDestinationSubmit} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'thread':
        return <ThreadView data={generatedData.thread} />;
      case 'reelScript':
        return <ReelScriptView data={generatedData.reelScript} />;
      case 'storyboard':
        return <StoryboardView data={generatedData.storyboard} />;
      case 'caption':
        return <CaptionView data={generatedData.caption} />;
      case 'hashtag':
        return <HashtagView data={generatedData.hashtag} />;
      case 'voiceOver':
        return <VoiceOverView data={generatedData.voiceOver} />;
      case 'imagePrompt':
        return <ImagePromptView data={generatedData.imagePrompt} />;
      case 'videoPrompt':
        return <VideoPromptView data={generatedData.videoPrompt} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      {/* Header */}
      <header className="bg-white border-b border-[#E8E8E8] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-[#666666] hover:text-[#333333] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back</span>
              </Link>
              <div className="h-6 w-px bg-[#E8E8E8]" />
              <div>
                <h1 className="font-semibold text-[#333333]">{destination}</h1>
                <p className="text-xs text-[#999999]">Generated {new Date(generatedData.generatedAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-[#E8E8E8] text-[#666666] rounded-lg hover:bg-[#F8F7F2] transition-colors">
                <Save className="w-4 h-4" />
                Save
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#E8E8E8] text-[#666666] rounded-lg hover:bg-[#F8F7F2] transition-colors">
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button
                onClick={() => setShowExportModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#e85d2f] transition-colors"
              >
                <Download className="w-4 h-4" />
                Export All
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <ContentTabs activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as TabId)} />
          <div className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] p-6 sm:p-8">
            {renderContent()}
          </div>
        </div>
      </main>

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        destination={destination}
        data={generatedData}
      />
    </div>
  );
}