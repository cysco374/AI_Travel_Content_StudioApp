'use client';

import { useState } from 'react';
import { Loader2, Sparkles, Globe, Users, Palette, MessageSquare } from 'lucide-react';

interface DestinationFormData {
  destination: string;
  destinationType: string;
  targetAudience: string;
  tone: string;
  language: string;
  platforms: string[];
}

const destinationTypes = ['Beach', 'Mountain', 'Urban', 'Cultural', 'Adventure', 'Nature', 'Historical'];
const targetAudiences = ['Backpackers', 'Luxury Travelers', 'Families', 'Couples', 'Solo Travelers', 'Business'];
const tones = ['Adventure', 'Luxury', 'Educational', 'Fun', 'Relaxing', 'Cultural'];
const languages = ['English', 'Indonesian', 'Spanish', 'French', 'Japanese'];
const platformOptions = ['Instagram', 'TikTok', 'Twitter', 'YouTube', 'LinkedIn'];

export default function DestinationInput({ onGenerate }: { onGenerate: (data: DestinationFormData) => void }) {
  const [formData, setFormData] = useState<DestinationFormData>({
    destination: '',
    destinationType: '',
    targetAudience: '',
    tone: '',
    language: 'English',
    platforms: ['Instagram', 'TikTok', 'Twitter'],
  });
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.destination.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination: formData.destination }),
      });

      if (!response.ok) throw new Error('Generation failed');

      const data = await response.json();
      onGenerate(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const togglePlatform = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FFB700] flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
            Create Content Magic
          </h1>
          <p className="text-xl text-[#666666] max-w-2xl mx-auto">
            Enter any destination and watch AI generate 8 professional content types in seconds
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Input */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#E8E8E8]">
            <label htmlFor="destination" className="block text-lg font-semibold text-[#333333] mb-3">
              Destination Name
            </label>
            <input
              id="destination"
              type="text"
              placeholder="e.g., Bali, Lake Louise, Tokyo Tower, Santorini"
              className="input-field text-lg"
              value={formData.destination}
              onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
              disabled={isGenerating}
            />
            <p className="text-sm text-[#999999] mt-2">
              Be as specific as possible for better results
            </p>

            {/* Quick Examples */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['Bali, Indonesia', 'Santorini, Greece', 'Tokyo Tower', 'Swiss Alps', 'Machu Picchu'].map(example => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, destination: example }))}
                  className="px-3 py-1 text-sm bg-[#F8F7F2] hover:bg-[#FF6B35]/10 text-[#666666] hover:text-[#FF6B35] rounded-full transition-colors border border-[#E8E8E8]"
                  disabled={isGenerating}
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Options Toggle */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-[#FF6B35] hover:text-[#e85d2f] font-medium transition-colors"
              disabled={isGenerating}
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Options
            </button>
          </div>

          {/* Advanced Options */}
          {showAdvanced && (
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#E8E8E8] space-y-6">
              <h3 className="text-xl font-semibold text-[#333333] mb-4">Advanced Options</h3>

              {/* Destination Type */}
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Globe className="w-4 h-4 inline mr-2" />
                  Destination Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {destinationTypes.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, destinationType: prev.destinationType === type ? '' : type }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.destinationType === type
                          ? 'bg-[#FF6B35] text-white'
                          : 'bg-[#F8F7F2] text-[#666666] hover:bg-[#FF6B35]/10'
                      }`}
                      disabled={isGenerating}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Users className="w-4 h-4 inline mr-2" />
                  Target Audience
                </label>
                <div className="flex flex-wrap gap-2">
                  {targetAudiences.map(audience => (
                    <button
                      key={audience}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, targetAudience: prev.targetAudience === audience ? '' : audience }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.targetAudience === audience
                          ? 'bg-[#004E89] text-white'
                          : 'bg-[#F8F7F2] text-[#666666] hover:bg-[#004E89]/10'
                      }`}
                      disabled={isGenerating}
                    >
                      {audience}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Palette className="w-4 h-4 inline mr-2" />
                  Content Tone
                </label>
                <div className="flex flex-wrap gap-2">
                  {tones.map(tone => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, tone: prev.tone === tone ? '' : tone }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.tone === tone
                          ? 'bg-[#FFB700] text-white'
                          : 'bg-[#F8F7F2] text-[#666666] hover:bg-[#FFB700]/10'
                      }`}
                      disabled={isGenerating}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Language
                </label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData(prev => ({ ...prev, language: e.target.value }))}
                  className="input-field"
                  disabled={isGenerating}
                >
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>

              {/* Platforms */}
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  Target Platforms
                </label>
                <div className="flex flex-wrap gap-2">
                  {platformOptions.map(platform => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.platforms.includes(platform)
                          ? 'bg-[#2ECC71] text-white'
                          : 'bg-[#F8F7F2] text-[#666666] hover:bg-[#2ECC71]/10'
                      }`}
                      disabled={isGenerating}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Generate Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={!formData.destination.trim() || isGenerating}
              className="btn-primary text-lg px-12 py-4 inline-flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Generating Content...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Generate Content Suite
                </>
              )}
            </button>
            <p className="text-sm text-[#999999] mt-3">
              ⏱️ Typically takes 30-90 seconds • Generates 8 content types
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}