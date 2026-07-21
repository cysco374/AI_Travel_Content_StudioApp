'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, FileText, Clock, TrendingUp, Plus } from 'lucide-react';

interface ContentItem {
  id: string;
  destination: string;
  date: string;
  types: string[];
}

export default function Dashboard() {
  const [recentContent] = useState<ContentItem[]>([
    { id: '1', destination: 'Bali, Indonesia', date: '2 hours ago', types: ['Thread', 'Caption', 'Hashtag'] },
    { id: '2', destination: 'Santorini, Greece', date: '1 day ago', types: ['Reel Script', 'Storyboard'] },
    { id: '3', destination: 'Tokyo Tower', date: '3 days ago', types: ['Thread', 'Caption', 'Hashtag', 'Voice Over'] },
  ]);

  const stats = [
    { label: 'Generations This Month', value: '12', icon: Sparkles, color: '#FF6B35' },
    { label: 'Total Content', value: '48', icon: FileText, color: '#004E89' },
    { label: 'Time Saved', value: '24h', icon: Clock, color: '#FFB700' },
    { label: 'Avg. Engagement', value: '+340%', icon: TrendingUp, color: '#2ECC71' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      {/* Header */}
      <header className="bg-white border-b border-[#E8E8E8] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-[#FF6B35]">
              AI Travel Content Studio
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/dashboard" className="text-[#FF6B35] font-medium">Dashboard</Link>
              <Link href="/generate" className="text-[#666666] hover:text-[#333333] transition-colors">Generate</Link>
              <Link href="#" className="text-[#666666] hover:text-[#333333] transition-colors">Library</Link>
              <Link href="#" className="text-[#666666] hover:text-[#333333] transition-colors">Settings</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link
                href="/generate"
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                New Generation
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Welcome back! 👋</h1>
          <p className="text-[#666666]">Here's what's happening with your content today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-[#333333] mb-1">{stat.value}</div>
                <div className="text-sm text-[#999999]">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Quick Generate */}
        <div className="bg-gradient-to-br from-[#FF6B35] to-[#FFB700] rounded-2xl p-8 mb-12 text-white">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold mb-2">Ready to Create Content?</h2>
            <p className="text-white/90 mb-6">
              Enter any destination and generate 8 professional content types in seconds.
            </p>
            <Link
              href="/generate"
              className="inline-flex items-center gap-2 bg-white text-[#FF6B35] px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              Start Generating
            </Link>
          </div>
        </div>

        {/* Recent Content */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#333333]">Recent Creations</h2>
            <Link href="#" className="text-[#FF6B35] hover:text-[#e85d2f] font-medium">
              View all
            </Link>
          </div>

          {recentContent.length > 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F8F7F2]">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#333333]">Destination</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#333333]">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#333333]">Content Types</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-[#333333]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8E8]">
                    {recentContent.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F8F7F2] transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-[#333333]">{item.destination}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#666666]">{item.date}</td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {item.types.map((type, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 bg-[#FF6B35]/10 text-[#FF6B35] text-xs rounded-full"
                              >
                                {type}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/generate?id=${item.id}`}
                            className="text-[#FF6B35] hover:text-[#e85d2f] font-medium text-sm"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-[#333333] mb-2">No content yet</h3>
              <p className="text-[#666666] mb-6">Start by generating your first content!</p>
              <Link href="/generate" className="btn-primary inline-flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Generate Content
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}