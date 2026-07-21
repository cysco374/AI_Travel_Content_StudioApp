// src/pages/index.tsx
import type { NextPage } from 'next';
import Link from 'next/link';
import Head from 'next/head';

interface Feature {
  id: number;
  name: string;
  description: string;
  icon: string;
}

interface PricingTier {
  name: string;
  price: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const features: Feature[] = [
  {
    id: 1,
    name: 'Thread Generator',
    description: 'Generate connected tweets for Twitter/X telling a comprehensive story about your destination',
    icon: '🧵'
  },
  {
    id: 2,
    name: 'Reel Script',
    description: 'Create engaging 15-30 second video scripts for Instagram Reels, TikTok, YouTube Shorts',
    icon: '🎬'
  },
  {
    id: 3,
    name: 'Storyboard',
    description: 'Frame-by-frame visual plan with camera angles, movements, and timing for production',
    icon: '📋'
  },
  {
    id: 4,
    name: 'Caption Generator',
    description: 'Multi-platform captions optimized for Instagram, TikTok, YouTube, LinkedIn',
    icon: '💬'
  },
  {
    id: 5,
    name: 'Hashtag Generator',
    description: 'Relevant and trending hashtags grouped by platform with reach optimization',
    icon: '#️⃣'
  },
  {
    id: 6,
    name: 'Voice Over Script',
    description: 'Professional narration script with timing, pauses, and intonation notes',
    icon: '🎙️'
  },
  {
    id: 7,
    name: 'Image Prompts',
    description: 'Detailed prompts for Midjourney, DALL-E, Stable Diffusion in multiple styles',
    icon: '🎨'
  },
  {
    id: 8,
    name: 'Video Prompts',
    description: 'Comprehensive production brief with scene breakdown, mood, music, and technical specs',
    icon: '📹'
  }
];

const pricing: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    features: [
      '5 generations per month',
      'Basic outputs (Thread, Caption, Hashtag)',
      'Web app only',
      'Community support'
    ],
    cta: 'Try Free'
  },
  {
    name: 'Pro',
    price: '$9.99',
    features: [
      'Unlimited generations',
      'All 8 output types',
      'Advanced customization',
      'Priority email support',
      'Export to multiple formats'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Business',
    price: '$29.99',
    features: [
      'All Pro features',
      'Batch processing (10+ destinations)',
      'API access',
      'Team collaboration (3 users)',
      'Priority support (1-hour response)'
    ],
    cta: 'Contact Sales'
  }
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>AI Travel Content Studio - Transform Destinations into Content</title>
        <meta name="description" content="Generate 8 professional content types from any destination name. Thread, Reel Script, Storyboard, Caption, Hashtag, Voice Over, Image & Video Prompts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-[#F8F7F2]">
        {/* Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8E8E8]">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center space-x-2" aria-label="AI Travel Content Studio Home">
                  <span className="text-2xl font-bold text-[#FF6B35]">AI Travel Content Studio</span>
                </Link>
              </div>

              <div className="hidden md:flex items-center space-x-8">
                <Link href="#features" className="text-[#333333] hover:text-[#FF6B35] transition-colors font-medium">
                  Features
                </Link>
                <Link href="#how-it-works" className="text-[#333333] hover:text-[#FF6B35] transition-colors font-medium">
                  How It Works
                </Link>
                <Link href="#pricing" className="text-[#333333] hover:text-[#FF6B35] transition-colors font-medium">
                  Pricing
                </Link>
                <Link href="#testimonials" className="text-[#333333] hover:text-[#FF6B35] transition-colors font-medium">
                  Testimonials
                </Link>
              </div>

              <div className="hidden md:flex items-center space-x-4">
                <Link href="/login" className="text-[#333333] hover:text-[#FF6B35] transition-colors font-medium">
                  Sign In
                </Link>
                <Link href="/signup" className="btn-primary">
                  Start Free Trial
                </Link>
              </div>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-16">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F0] via-[#F8F7F2] to-[#E8F4FA]" />
            <div className="absolute top-20 right-10 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#004E89]/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-sm font-medium mb-8">
                <span className="mr-2">🚀 New: Phase 2 Features Released</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#333333] leading-tight mb-6">
                AI Travel Content Studio
              </h1>
              <p className="text-xl sm:text-2xl text-[#666666] max-w-3xl mx-auto mb-10 leading-relaxed">
                Transform any destination into a complete content suite in seconds.
                Generate 8 professional content types from just a destination name.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link href="/signup" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                  Start Free Trial
                </Link>
                <Link href="#how-it-works" className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
                  Watch Demo
                </Link>
              </div>

              {/* Trust Signals */}
              <div className="flex items-center justify-center gap-8 text-sm text-[#999999]">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['👤', '👤', '👤', '👤', '👤'].map((avatar, i) => (
                      <span key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB700] flex items-center justify-center text-white text-xs font-medium border-2 border-white">
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  <span>Join 1,000+ creators</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#FFB700]">★★★★★</span>
                  <span>4.8/5 rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⚡</span>
                  <span>5-10x faster</span>
                </div>
              </div>
            </div>

            {/* Hero Visual - Content Generation Demo */}
            <div className="mt-16 relative">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E8E8E8]">
                <div className="flex items-center px-4 py-3 bg-[#F8F7F2] border-b border-[#E8E8E8]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="ml-4 flex-1 text-center text-sm text-[#999999] font-mono">
                    ai-travel-studio.com/generate
                  </div>
                </div>

                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Input Side */}
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FFB700] flex items-center justify-center">
                        <span className="text-3xl">🏝️</span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#333333]">Enter Destination</h3>
                      <p className="text-[#999999] mt-1">Just type a place name</p>
                    </div>

                    <div className="bg-[#F8F7F2] rounded-xl p-6 border border-[#E8E8E8]">
                      <label htmlFor="destination" className="block text-sm font-medium text-[#333333] mb-2">
                        Destination Name
                      </label>
                      <input
                        id="destination"
                        type="text"
                        placeholder="e.g., Bali, Lake Louise, Tokyo Tower"
                        className="input-field"
                        defaultValue="Bali, Indonesia"
                        readOnly
                      />
                      <div className="mt-3 flex gap-2">
                        <span className="px-2 py-1 bg-[#FF6B35]/10 text-[#FF6B35] text-xs rounded-full">Beach</span>
                        <span className="px-2 py-1 bg-[#004E89]/10 text-[#004E89] text-xs rounded-full">Cultural</span>
                        <span className="px-2 py-1 bg-[#FFB700]/10 text-[#CC9200] text-xs rounded-full">Adventure</span>
                      </div>
                    </div>

                    <button className="btn-primary w-full py-4 text-lg">
                      Generate Content Suite
                    </button>
                  </div>

                  {/* Output Preview */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-[#333333] text-center">Generated Content Preview</h3>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Thread', icon: '🧵', color: '#1DA1F2', lines: ['Hidden gem in Bali...', 'Rich history...', 'Must visit!'] },
                        { label: 'Reel Script', icon: '🎬', color: '#E4405F', lines: ['[0-3s] Hook', '[3-15s] Content', '[15-30s] CTA'] },
                        { label: 'Storyboard', icon: '📋', color: '#FF6B35', lines: ['Frame 1: Drone', 'Frame 2: Detail', 'Frame 3: Action'] },
                        { label: 'Caption', icon: '💬', color: '#25D366', lines: ['Storytelling...', 'CTA', '#hashtags'] },
                        { label: 'Hashtags', icon: '#️⃣', color: '#FFB700', lines: ['#travel #bali', '#wanderlust', '#explore'] },
                        { label: 'Voice Over', icon: '🎙️', color: '#8B5CF6', lines: ['[0-3s] Intro', '[3-15s] Body', '[15-30s] CTA'] },
                        { label: 'Image Prompts', icon: '🎨', color: '#EC4899', lines: ['Cinematic wide', 'Close-up detail', 'Vintage style'] },
                        { label: 'Video Prompt', icon: '📹', color: '#06B6D4', lines: ['Scene breakdown', 'Music specs', 'Production notes'] }
                      ].map((item) => (
                        <div key={item.label} className="bg-white border border-[#E8E8E8] rounded-xl p-4 hover:border-[#FF6B35]/50 transition-colors">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${item.color}20` }}>
                              <span>{item.icon}</span>
                            </div>
                            <span className="font-semibold text-[#333333]">{item.label}</span>
                          </div>
                          <div className="space-y-1 text-sm text-[#666666] font-mono">
                            {item.lines.map((line, i) => (
                              <div key={i} className="truncate">{line}</div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
                8 Content Formats, 1 Simple Input
              </h2>
              <p className="text-xl text-[#666666] max-w-2xl mx-auto">
                Generate professional-grade content instantly. Each output is optimized for its platform and ready to publish.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <article
                  key={feature.id}
                  className="card group relative overflow-hidden"
                  style={{ borderTop: `4px solid ${['#FF6B35', '#004E89', '#FFB700', '#2ECC71', '#E74C3C', '#8B5CF6', '#EC4899', '#06B6D4'][index]}` }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-2">{feature.name}</h3>
                  <p className="text-[#666666] leading-relaxed">{feature.description}</p>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="#features" className="btn-secondary inline-block">
                See All Features in Action
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-[#F8F7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
                How It Works
              </h2>
              <p className="text-xl text-[#666666] max-w-2xl mx-auto">
                From destination to published content in 5 simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {[
                { step: 1, title: 'Enter Destination', desc: 'Type any destination name - city, landmark, or hidden gem', icon: '✏️', color: '#FF6B35' },
                { step: 2, title: 'AI Analyzes', desc: 'Our AI researches the destination, finds unique angles, and identifies key selling points', icon: '🤖', color: '#004E89' },
                { step: 3, title: 'Generate Content', desc: 'All 8 content types are created in parallel - thread, script, storyboard, captions, hashtags, voice over, image & video prompts', icon: '⚡', color: '#FFB700' },
                { step: 4, title: 'Review & Edit', desc: 'Preview each output in platform-specific mockups. Edit inline with our rich text editor', icon: '✏️', color: '#2ECC71' },
                { step: 5, title: 'Export & Publish', desc: 'Download as PDF/Docx, copy to clipboard, or schedule directly to social platforms', icon: '📤', color: '#8B5CF6' }
              ].map((item) => (
                <div key={item.step} className="relative">
                  {/* Connecting line */}
                  {item.step < 5 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${item.color}, ${['#004E89', '#FFB700', '#2ECC71', '#8B5CF6'][item.step - 1]})` }} />
                  )}

                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-2xl font-bold text-white relative"
                      style={{ backgroundColor: item.color }}>
                      {item.step}
                    </div>
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: `${item.color}20` }}>
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-[#333333] mb-2">{item.title}</h3>
                    <p className="text-[#666666]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-[#999999] text-lg">
                ⏱️ Complete in under 2 minutes • 🎯 95%+ success rate • 📱 Mobile optimized
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
                Loved by Travel Creators Worldwide
              </h2>
              <p className="text-xl text-[#666666] max-w-2xl mx-auto">
                See how creators are growing their audience with AI Travel Content Studio
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
              {[
                { value: '1,000+', label: 'Happy Users' },
                { value: '4.8/5', label: 'Average Rating' },
                { value: '2.5M+', label: 'Content Generated' }
              ].map((stat) => (
                <div key={stat.label} className="text-center p-6 bg-[#F8F7F2] rounded-2xl">
                  <div className="text-4xl sm:text-5xl font-bold text-[#FF6B35] mb-2">{stat.value}</div>
                  <div className="text-[#666666]">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Testimonial Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  text: "AI Travel Content Studio cut my content creation time from 4 hours to 20 minutes. The thread generator alone is worth the subscription - my Twitter engagement tripled!",
                  author: "Sarah Chen",
                  handle: "@sarahwanderlust",
                  role: "Travel Creator • 120K followers",
                  avatar: "SC"
                },
                {
                  text: "As a travel agency, we need consistent content for 20+ destinations. This tool produces professional-grade content that our clients love. ROI is incredible.",
                  author: "Marcus Johnson",
                  handle: "@marcustravelco",
                  role: "Marketing Director • Wanderlust Agency",
                  avatar: "MJ"
                },
                {
                  text: "Started with zero followers, now at 45K in 3 months. The hashtag generator and reel scripts are game-changers. Finally a tool that understands travel content!",
                  author: "Aisha Rahman",
                  handle: "@aishagoesplaces",
                  role: "Micro-Influencer • 45K followers",
                  avatar: "AR"
                }
              ].map((testimonial, i) => (
                <div key={i} className="card relative">
                  <div className="text-3xl text-[#FF6B35]/20 mb-4">"</div>
                  <p className="text-[#333333] leading-relaxed mb-6 italic">{testimonial.text}</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: `hsl(${i * 120}, 70%, 50%)` }}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-[#333333]">{testimonial.author}</div>
                      <div className="text-[#FF6B35] text-sm font-medium">{testimonial.handle}</div>
                      <div className="text-[#999999] text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-4 text-[#FFB700]">
                    ★★★★★
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-[#F8F7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-[#666666] max-w-2xl mx-auto">
                Start free. Scale as you grow. No hidden fees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricing.map((tier, index) => (
                <div
                  key={tier.name}
                  className={`relative rounded-2xl p-8 flex flex-col ${
                    tier.popular
                      ? 'bg-white ring-2 ring-[#FF6B35] shadow-xl scale-105 z-10'
                      : 'bg-white shadow-lg hover:shadow-xl'
                  } transition-all duration-300`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-[#FF6B35] text-white text-xs font-bold px-3 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-[#333333] mb-2">{tier.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-5xl font-bold text-[#333333]">{tier.price}</span>
                      <span className="text-[#999999]">/month</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-[#2ECC71] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[#666666]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/signup"
                    className={`w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                      tier.popular ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {tier.cta}
                  </Link>

                  {!tier.popular && (
                    <p className="text-center text-[#999999] text-sm mt-4">
                      {tier.name === 'Free' ? 'No credit card required' : '30-day money back guarantee'}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-[#999999]">All plans include 30-day money-back guarantee • Cancel anytime • GDPR compliant</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#FF6B35] via-[#FF8C50] to-[#FFB700]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Travel Content?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join 1,000+ creators who save 5-10 hours per content batch. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="bg-white text-[#FF6B35] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/90 transition-colors w-full sm:w-auto">
                Start Free Trial
              </Link>
              <Link href="#features" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors w-full sm:w-auto">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#333333] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl font-bold text-[#FF6B35]">AI Travel Content Studio</span>
                </div>
                <p className="text-gray-400 max-w-sm mb-6">
                  The all-in-one AI platform for travel content creators. Transform any destination into professional content in seconds.
                </p>
                <div className="flex gap-6">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">YouTube</a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">
                © 2024 AI Travel Content Studio. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Home;