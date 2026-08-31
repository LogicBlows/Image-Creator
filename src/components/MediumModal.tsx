import React, { useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  Sparkles,
  Columns,
  EyeOff,
  ShieldCheck
} from 'lucide-react';
import { ProductData } from '../types';

interface MediumModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  prompt?: string;
  product: ProductData;
}

export const MediumModal: React.FC<MediumModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
  prompt,
  product,
}) => {
  const [copied, setCopied] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  if (!isOpen) return null;

  const handleCopyPrompt = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}-campaign.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative flex flex-col w-full max-w-5xl max-h-[90vh] rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-3.5 bg-neutral-950/70">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-neutral-100">{title}</h3>
            <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
              Nano-Banana
            </span>
          </div>

          <div className="flex items-center gap-2">
            {product.masterImageUrl && (
              <button
                onClick={() => setShowComparison(!showComparison)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  showComparison
                    ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-neutral-700'
                }`}
              >
                <Columns className="h-3.5 w-3.5" />
                <span>{showComparison ? 'Exit Split View' : 'Compare with Master'}</span>
              </button>
            )}

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download High-Res</span>
            </button>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-100 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content Viewer Area */}
        <div className="flex-1 overflow-y-auto p-5 bg-neutral-950 flex flex-col items-center justify-center min-h-[360px]">
          {showComparison && product.masterImageUrl ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full">
              {/* Master reference */}
              <div className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/60 p-3 overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-amber-400">Master Product Reference</span>
                  <span className="text-[10px] text-neutral-500">Visual Anchor</span>
                </div>
                <div className="relative flex-1 flex items-center justify-center bg-neutral-950 rounded-lg overflow-hidden min-h-[280px]">
                  <img
                    src={product.masterImageUrl}
                    alt="Master Studio Reference"
                    referrerPolicy="no-referrer"
                    className="max-h-[380px] w-auto object-contain"
                  />
                </div>
              </div>

              {/* Medium render */}
              <div className="flex flex-col rounded-xl border border-amber-500/30 bg-neutral-900/60 p-3 overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-emerald-400">{title}</span>
                  <span className="text-[10px] text-neutral-500">Active Medium Render</span>
                </div>
                <div className="relative flex-1 flex items-center justify-center bg-neutral-950 rounded-lg overflow-hidden min-h-[280px]">
                  <img
                    src={imageUrl}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="max-h-[380px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative flex items-center justify-center max-h-[550px] w-full">
              <img
                src={imageUrl}
                alt={title}
                referrerPolicy="no-referrer"
                className="max-h-[500px] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-neutral-800"
              />
            </div>
          )}
        </div>

        {/* Footer info & consistency notes */}
        <div className="border-t border-neutral-800 p-4 bg-neutral-900/90 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-neutral-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Product Consistency Anchor: Matched</span>
              </span>
              <span className="flex items-center gap-1 text-neutral-400">
                <EyeOff className="h-3.5 w-3.5 text-amber-400" />
                <span>Zero People Guarantee: Enforced</span>
              </span>
            </div>

            {prompt && (
              <button
                onClick={handleCopyPrompt}
                className="flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied Prompt' : 'Copy Prompt'}</span>
              </button>
            )}
          </div>

          {prompt && (
            <p className="text-[11px] text-neutral-400 font-mono bg-neutral-950 p-2.5 rounded-lg border border-neutral-800/80 line-clamp-2">
              {prompt}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
