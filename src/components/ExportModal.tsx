'use client';

import { useState } from 'react';
import { X, Download, FileText, File, Image, Share2, Mail, Calendar } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
  data: any;
}

export default function ExportModal({ isOpen, onClose, destination, data }: ExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<'pdf' | 'docx' | 'txt' | 'json'>('pdf');
  const [selectedOutputs, setSelectedOutputs] = useState<string[]>([
    'thread', 'reelScript', 'storyboard', 'caption', 'hashtag', 'voiceOver', 'imagePrompt', 'videoPrompt'
  ]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportMethod, setExportMethod] = useState<'download' | 'email' | 'schedule'>('download');

  const outputs = [
    { id: 'thread', label: 'Thread', icon: '🧵' },
    { id: 'reelScript', label: 'Reel Script', icon: '🎬' },
    { id: 'storyboard', label: 'Storyboard', icon: '📋' },
    { id: 'caption', label: 'Caption', icon: '💬' },
    { id: 'hashtag', label: 'Hashtag', icon: '#️⃣' },
    { id: 'voiceOver', label: 'Voice Over', icon: '🎙️' },
    { id: 'imagePrompt', label: 'Image Prompt', icon: '🎨' },
    { id: 'videoPrompt', label: 'Video Prompt', icon: '📹' },
  ];

  const toggleOutput = (id: string) => {
    setSelectedOutputs(prev =>
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);

    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          data,
          format: selectedFormat,
          outputs: selectedOutputs,
          method: exportMethod,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${destination.replace(/\s+/g, '_')}_content.${selectedFormat}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        onClose();
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[#E8E8E8]">
          <h2 className="text-2xl font-bold text-[#333333]">Export Your Content</h2>
          <button onClick={onClose} className="text-[#999999] hover:text-[#333333] transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Export Method */}
          <div>
            <label className="block text-sm font-semibold text-[#333333] mb-3">
              Export Method
            </label>
            <div className="flex gap-3">
              {[
                { id: 'download', label: 'Download', icon: Download },
                { id: 'email', label: 'Email', icon: Mail },
                { id: 'schedule', label: 'Schedule', icon: Calendar },
              ].map(method => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setExportMethod(method.id as any)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-colors ${
                      exportMethod === method.id
                        ? 'border-[#FF6B35] bg-[#FF6B35]/5 text-[#FF6B35]'
                        : 'border-[#E8E8E8] text-[#666666] hover:border-[#FF6B35]/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {method.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <label className="block text-sm font-semibold text-[#333333] mb-3">
              Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'pdf', label: 'PDF', icon: FileText, desc: 'Professional document' },
                { id: 'docx', label: 'Word', icon: File, desc: 'Editable document' },
                { id: 'txt', label: 'Text', icon: File, desc: 'Plain text files' },
                { id: 'json', label: 'JSON', icon: File, desc: 'Data export' },
              ].map(format => {
                const Icon = format.icon;
                return (
                  <button
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id as any)}
                    className={`p-4 rounded-lg border-2 text-left transition-colors ${
                      selectedFormat === format.id
                        ? 'border-[#FF6B35] bg-[#FF6B35]/5'
                        : 'border-[#E8E8E8] hover:border-[#FF6B35]/50'
                    }`}
                  >
                    <Icon className="w-6 h-6 mb-2 text-[#FF6B35]" />
                    <div className="font-semibold text-[#333333]">{format.label}</div>
                    <div className="text-xs text-[#999999]">{format.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Output Selection */}
          <div>
            <label className="block text-sm font-semibold text-[#333333] mb-3">
              Select Outputs to Include
            </label>
            <div className="grid grid-cols-2 gap-3">
              {outputs.map(output => (
                <label
                  key={output.id}
                  className="flex items-center gap-3 p-3 border border-[#E8E8E8] rounded-lg cursor-pointer hover:border-[#FF6B35]/50 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedOutputs.includes(output.id)}
                    onChange={() => toggleOutput(output.id)}
                    className="w-4 h-4 text-[#FF6B35] rounded"
                  />
                  <span className="text-lg">{output.icon}</span>
                  <span className="text-sm font-medium text-[#333333]">{output.label}</span>
                </label>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setSelectedOutputs(outputs.map(o => o.id))}
                className="text-sm text-[#FF6B35] hover:text-[#e85d2f]"
              >
                Select All
              </button>
              <span className="text-[#CCCCCC]">|</span>
              <button
                onClick={() => setSelectedOutputs([])}
                className="text-sm text-[#FF6B35] hover:text-[#e85d2f]"
              >
                Deselect All
              </button>
            </div>
          </div>

          {/* Email Options */}
          {exportMethod === 'email' && (
            <div className="bg-[#F8F7F2] rounded-lg p-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">
                  Recipient Email
                </label>
                <input
                  type="email"
                  placeholder="recipient@example.com"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder={`Content for ${destination}`}
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Schedule Options */}
          {exportMethod === 'schedule' && (
            <div className="bg-[#F8F7F2] rounded-lg p-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">
                  Schedule Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">
                  Timezone
                </label>
                <select className="input-field">
                  <option>Asia/Jakarta (WIB)</option>
                  <option>Asia/Singapore (SGT)</option>
                  <option>UTC</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-[#E8E8E8]">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-[#E8E8E8] text-[#666666] rounded-lg hover:bg-[#F8F7F2] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={selectedOutputs.length === 0 || isExporting}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export ({selectedOutputs.length} outputs)
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}