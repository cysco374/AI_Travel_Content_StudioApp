'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  User, Mail, Lock, CreditCard, Bell, Shield, Key,
  Save, ArrowLeft, Globe, Palette, Clock, Monitor
} from 'lucide-react';

type TabId = 'account' | 'preferences' | 'billing' | 'security' | 'notifications' | 'api';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('account');
  const router = useRouter();

  const tabs = [
    { id: 'account' as TabId, label: 'Account', icon: User },
    { id: 'preferences' as TabId, label: 'Preferences', icon: Palette },
    { id: 'billing' as TabId, label: 'Billing', icon: CreditCard },
    { id: 'security' as TabId, label: 'Security', icon: Shield },
    { id: 'notifications' as TabId, label: 'Notifications', icon: Bell },
    { id: 'api' as TabId, label: 'API & Integrations', icon: Key },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <header className="bg-white border-b border-[#E8E8E8] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2 text-[#666666] hover:text-[#333333] transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Dashboard</span>
              </Link>
            </div>
            <h1 className="text-xl font-bold text-[#333333]">Settings</h1>
            <div className="w-32" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] overflow-hidden">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#FF6B35]/5 text-[#FF6B35] border-l-4 border-[#FF6B35]'
                        : 'text-[#666666] hover:bg-[#F8F7F2] border-l-4 border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] p-6 sm:p-8">
              {activeTab === 'account' && <AccountTab />}
              {activeTab === 'preferences' && <PreferencesTab />}
              {activeTab === 'billing' && <BillingTab />}
              {activeTab === 'security' && <SecurityTab />}
              {activeTab === 'notifications' && <NotificationsTab />}
              {activeTab === 'api' && <ApiTab />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function AccountTab() {
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    username: 'johndoe',
    bio: 'Travel content creator and photographer',
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">Account Information</h2>
        <p className="text-[#666666]">Manage your account details and profile</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB700] flex items-center justify-center text-white text-2xl font-bold">
            JD
          </div>
          <div>
            <button className="btn-secondary text-sm">Change Avatar</button>
            <p className="text-xs text-[#999999] mt-1">JPG, PNG. Max 2MB</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">Username</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
            className="input-field h-24 resize-none"
          />
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          <button className="btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  );
}

function PreferencesTab() {
  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'en',
    autoSave: true,
    autoSaveFrequency: '30s',
    editorFontSize: 14,
    editorFontFamily: 'sans-serif',
    showLineNumbers: true,
    showCharacterCount: true,
    generationSpeed: 'balanced',
    contentQuality: 'standard',
    autoGenerateHashtags: true,
    includeStoryboard: true,
    generateVoiceOver: false,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">Preferences</h2>
        <p className="text-[#666666]">Customize your experience</p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            Appearance
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Theme</label>
              <select
                value={preferences.theme}
                onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value }))}
                className="input-field"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Language</label>
              <select
                value={preferences.language}
                onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
                className="input-field"
              >
                <option value="en">English</option>
                <option value="id">Indonesian</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Editor Preferences
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-[#333333]">Auto-save</label>
                <p className="text-xs text-[#999999]">Automatically save your work</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.autoSave}
                  onChange={(e) => setPreferences(prev => ({ ...prev, autoSave: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Auto-save Frequency</label>
              <select
                value={preferences.autoSaveFrequency}
                onChange={(e) => setPreferences(prev => ({ ...prev, autoSaveFrequency: e.target.value }))}
                className="input-field"
              >
                <option value="30s">Every 30 seconds</option>
                <option value="1m">Every 1 minute</option>
                <option value="5m">Every 5 minutes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Editor Font Size</label>
              <input
                type="range"
                min="12"
                max="18"
                value={preferences.editorFontSize}
                onChange={(e) => setPreferences(prev => ({ ...prev, editorFontSize: parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-sm text-[#999999]">{preferences.editorFontSize}px</div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Generation Preferences
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Generation Speed</label>
              <select
                value={preferences.generationSpeed}
                onChange={(e) => setPreferences(prev => ({ ...prev, generationSpeed: e.target.value }))}
                className="input-field"
              >
                <option value="fast">Fast (Lower quality)</option>
                <option value="balanced">Balanced</option>
                <option value="detailed">Detailed (Higher quality)</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-[#333333]">Auto-generate Hashtags</label>
                <p className="text-xs text-[#999999]">Include hashtags in every generation</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.autoGenerateHashtags}
                  onChange={(e) => setPreferences(prev => ({ ...prev, autoGenerateHashtags: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-[#333333]">Include Storyboard</label>
                <p className="text-xs text-[#999999]">Generate storyboard by default</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.includeStoryboard}
                  onChange={(e) => setPreferences(prev => ({ ...prev, includeStoryboard: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-[#333333]">Generate Voice Over</label>
                <p className="text-xs text-[#999999]">Include voice over scripts</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.generateVoiceOver}
                  onChange={(e) => setPreferences(prev => ({ ...prev, generateVoiceOver: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}

function BillingTab() {
  const plans = [
    { name: 'Free', price: '$0', features: ['5 generations/month', 'Basic outputs', 'Web app only'], current: false },
    { name: 'Pro', price: '$9.99', features: ['Unlimited generations', 'All 8 outputs', 'Advanced customization', 'Priority support'], current: true },
    { name: 'Business', price: '$29.99', features: ['All Pro features', 'Batch processing', 'API access', 'Team collaboration'], current: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">Billing & Subscription</h2>
        <p className="text-[#666666]">Manage your subscription and payment methods</p>
      </div>

      <div className="bg-gradient-to-r from-[#FF6B35] to-[#FFB700] rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-white/80 mb-1">Current Plan</div>
            <div className="text-3xl font-bold mb-2">Pro</div>
            <div className="text-white/90">$9.99/month • Billed monthly</div>
          </div>
          <button className="bg-white text-[#FF6B35] px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
            Upgrade Plan
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-[#333333] mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 border-2 ${
                plan.current
                  ? 'border-[#FF6B35] bg-[#FF6B35]/5'
                  : 'border-[#E8E8E8] bg-white'
              }`}
            >
              {plan.current && (
                <span className="inline-block px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full mb-3">
                  Current Plan
                </span>
              )}
              <h4 className="text-xl font-bold text-[#333333] mb-2">{plan.name}</h4>
              <div className="text-3xl font-bold text-[#FF6B35] mb-4">{plan.price}<span className="text-sm text-[#999999]">/mo</span></div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#666666]">
                    <span className="text-[#2ECC71] mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2 rounded-lg font-medium transition-colors ${
                  plan.current
                    ? 'bg-[#F8F7F2] text-[#999999] cursor-default'
                    : 'btn-primary'
                }`}
                disabled={plan.current}
              >
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-[#333333] mb-4">Payment Method</h3>
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <div className="font-medium text-[#333333]">Visa ending in 4242</div>
                <div className="text-sm text-[#999999]">Expires 12/2025</div>
              </div>
            </div>
            <button className="text-[#FF6B35] hover:text-[#e85d2f] font-medium text-sm">
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">Security</h2>
        <p className="text-[#666666]">Manage your password and security settings</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Change Password
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Current Password</label>
              <input type="password" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">New Password</label>
              <input type="password" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">Confirm New Password</label>
              <input type="password" className="input-field" />
            </div>
            <button className="btn-primary">Update Password</button>
          </div>
        </div>

        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Two-Factor Authentication
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#333333] font-medium">2FA is currently disabled</p>
              <p className="text-sm text-[#999999]">Add an extra layer of security to your account</p>
            </div>
            <button className="btn-secondary">Enable 2FA</button>
          </div>
        </div>

        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">Active Sessions</h3>
          <div className="space-y-3">
            {[
              { device: 'Chrome on Windows', location: 'Jakarta, Indonesia', current: true },
              { device: 'Safari on iPhone', location: 'Bali, Indonesia', current: false },
            ].map((session, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-[#E8E8E8] last:border-b-0">
                <div>
                  <div className="font-medium text-[#333333]">{session.device}</div>
                  <div className="text-sm text-[#999999]">{session.location}</div>
                </div>
                {session.current ? (
                  <span className="px-3 py-1 bg-[#2ECC71]/10 text-[#2ECC71] text-xs rounded-full font-medium">
                    Current
                  </span>
                ) : (
                  <button className="text-[#E74C3C] hover:text-[#c73550] text-sm font-medium">
                    Sign Out
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [settings, setSettings] = useState({
    email: true,
    inApp: true,
    generationComplete: true,
    weeklyDigest: true,
    productUpdates: false,
    specialOffers: false,
  });

  const toggleSetting = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof settings] }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">Notifications</h2>
        <p className="text-[#666666]">Manage how you receive notifications</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">Email Notifications</h3>
          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email notifications', desc: 'Receive notifications via email' },
              { key: 'generationComplete', label: 'Generation complete', desc: 'When your content is ready' },
              { key: 'weeklyDigest', label: 'Weekly digest', desc: 'Summary of your activity' },
              { key: 'productUpdates', label: 'Product updates', desc: 'New features and improvements' },
              { key: 'specialOffers', label: 'Special offers', desc: 'Promotions and discounts' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#333333]">{item.label}</div>
                  <div className="text-sm text-[#999999]">{item.desc}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[item.key as keyof typeof settings] as boolean}
                    onChange={() => toggleSetting(item.key)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">In-App Notifications</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-[#333333]">In-app notifications</div>
                <div className="text-sm text-[#999999]">Show notifications in the app</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.inApp}
                  onChange={() => toggleSetting('inApp')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#FF6B35]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF6B35]"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#333333] mb-1">API & Integrations</h2>
        <p className="text-[#666666]">Manage your API keys and connected applications</p>
      </div>

      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#333333] mb-4">API Keys</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-[#E8E8E8]">
            <div>
              <div className="font-medium text-[#333333]">Production API Key</div>
              <div className="text-sm text-[#999999] font-mono">sk_live_••••••••••••••••</div>
            </div>
            <div className="flex gap-2">
              <button className="text-[#FF6B35] hover:text-[#e85d2f] text-sm font-medium">Copy</button>
              <button className="text-[#E74C3C] hover:text-[#c73550] text-sm font-medium">Revoke</button>
            </div>
          </div>
        </div>
        <button className="btn-secondary mt-4">+ Generate New API Key</button>
      </div>

      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#333333] mb-4">Connected Applications</h3>
        <div className="space-y-3">
          {['Google Drive', 'Dropbox', 'Notion'].map((app, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-[#E8E8E8] last:border-b-0">
              <div>
                <div className="font-medium text-[#333333]">{app}</div>
                <div className="text-sm text-[#999999]">Connected 2 days ago</div>
              </div>
              <button className="text-[#E74C3C] hover:text-[#c73550] text-sm font-medium">Disconnect</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}