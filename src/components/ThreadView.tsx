'use client';

import { useState } from 'react';
import { Copy, Check, RefreshCw, Edit3 } from 'lucide-react';

interface ThreadViewProps {
  data: { tweets: string[] };
  onEdit?: (tweets: string[]) => void;
}

export default function ThreadView({ data, onEdit }: ThreadViewProps) {
  const [copied, setCopied] = useState(false);
  const [tweets, setTweets] = useState(data.tweets);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(tweets.join('\n\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateTweet = (index: number, value: string) => {
    const newTweets = [...tweets];
    newTweets[index] = value;
    setTweets(newTweets);
    onEdit?.(newTweets);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#333333]">Twitter/X Thread</h3>
        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-[#1DA1F2] text-white rounded-lg hover:bg-[#1a8cd8] transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Thread'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-[#E8E8E8] text-[#666666] rounded-lg hover:bg-[#F8F7F2] transition-colors">
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {tweets.map((tweet, index) => (
          <div key={index} className="bg-white border border-[#E8E8E8] rounded-xl p-4 hover:border-[#1DA1F2]/30 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <textarea
                  value={tweet}
                  onChange={(e) => updateTweet(index, e.target.value)}
                  className="w-full p-3 border border-[#E8E8E8] rounded-lg resize-none focus:border-[#1DA1F2] focus:outline-none focus:ring-2 focus:ring-[#1DA1F2]/20"
                  rows={2}
                  maxLength={280}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-[#999999]">{tweet.length}/280 characters</span>
                  <button className="text-[#1DA1F2] hover:text-[#1a8cd8] text-sm font-medium">
                    <Edit3 className="w-4 h-4 inline mr-1" />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}