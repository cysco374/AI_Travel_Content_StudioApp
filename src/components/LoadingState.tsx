'use client';

import { useState, useEffect } from 'react';
import { Loader2, Sparkles, Globe, Zap, CheckCircle } from 'lucide-react';

interface LoadingStateProps {
  destination: string;
  onComplete: (data: any) => void;
}

const steps = [
  { id: 'analyzing', label: 'Analyzing destination', icon: Globe, color: '#004E89' },
  { id: 'generating', label: 'Generating content', icon: Zap, color: '#FF6B35' },
  { id: 'optimizing', label: 'Optimizing for platforms', icon: Sparkles, color: '#FFB700' },
  { id: 'finalizing', label: 'Finalizing outputs', icon: CheckCircle, color: '#2ECC71' },
];

const tips = [
  "💡 Pro tip: High-quality photos boost engagement by 3x",
  "🎯 Best posting time: 7-9 AM and 5-7 PM local time",
  "📱 Video content gets 2x more shares than images",
  "✨ Use trending hashtags for 25% more reach",
  "🎨 Golden hour photos perform 40% better",
];

export default function LoadingState({ destination, onComplete }: LoadingStateProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15;
        if (newProgress >= 100) {
          clearInterval(interval);
          return 100;
        }
        return newProgress;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 2000);

    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % tips.length);
    }, 3000);

    return () => clearInterval(tipInterval);
  }, []);

  const handleComplete = async () => {
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination }),
      });

      if (response.ok) {
        const data = await response.json();
        onComplete(data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        handleComplete();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center">
        {/* Logo Animation */}
        <div className="mb-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FFB700] flex items-center justify-center animate-pulse">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-[#333333] mb-2">Creating Your Content Suite</h2>
          <p className="text-[#666666]">This usually takes 30-90 seconds</p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <div key={step.id} className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-[#2ECC71] text-white'
                        : isActive
                        ? 'text-white scale-110'
                        : 'bg-[#F8F7F2] text-[#999999]'
                    }`}
                    style={isActive ? { backgroundColor: step.color } : {}}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${isActive ? 'text-[#333333]' : 'text-[#999999]'}`}>
                      {step.label}
                    </p>
                    {isActive && (
                      <div className="mt-2 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            backgroundColor: step.color,
                            width: `${Math.min((progress - (index * 25)) * 4, 100)}%`,
                          }}
                        />
                      </div>
                    )}
                  </div>
                  {isCompleted && (
                    <CheckCircle className="w-5 h-5 text-[#2ECC71]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Overall Progress */}
          <div className="mt-8 pt-6 border-t border-[#E8E8E8]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#333333]">Overall Progress</span>
              <span className="text-sm font-bold text-[#FF6B35]">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-[#E8E8E8] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF6B35] to-[#FFB700] rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Destination Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <p className="text-sm text-[#999999] mb-1">Generating content for</p>
          <p className="text-lg font-semibold text-[#333333]">{destination}</p>
        </div>

        {/* Rotating Tips */}
        <div className="bg-[#FFF5F0] border border-[#FF6B35]/20 rounded-xl p-6">
          <p className="text-sm text-[#666666] italic transition-opacity duration-500">
            {tips[currentTip]}
          </p>
        </div>

        {/* Cancel Button */}
        <button className="mt-8 text-[#999999] hover:text-[#666666] text-sm transition-colors">
          Cancel generation
        </button>
      </div>
    </div>
  );
}