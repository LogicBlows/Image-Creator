import React, { useState } from 'react';
import { Sparkles, Download, Copy, Check, Maximize2, ShieldCheck, Tag, Palette, Layers } from 'lucide-react';
import { ProductData } from '../types';

interface MasterProductCardProps {
  product: ProductData;
  onEnlarge: (imageUrl: string, title: string, prompt?: string) => void;
}

export const MasterProductCard: React.FC<MasterProductCardProps> = ({
  product,
  onEnlarge,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = () => {
    if (product.masterPrompt) {
      navigator.clipboard.writeText(product.masterPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!product.masterImageUrl) return;
    const a = document.createElement('a');
    a.href = product.masterImageUrl;
    a.download = `${product.name.toLowerCase().replace(/\s+/g, '-')}-master-studio-shot.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!product.masterImageUrl) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/30 p-8 text-center backdrop-blur-sm flex flex-col items-center justify-center min-h-[380px]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-400 mb-4">
          <Sparkles className="h-7 w-7" />
        </div>
        <h3 className="text-base font-semibold text-neutral-200 mb-1">
          Master Visual Anchor Awaiting Generation
        </h3>
        <p className="max-w-md text-xs text-neutral-400 leading-relaxed mb-4">
          Click <strong className="text-amber-300 font-medium">"Generate Master Studio Product Anchor"</strong> above. Nano-Banana will produce a pristine studio hero shot used as the multimodal visual reference across all advertising mediums.
        </p>
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/80 px-3.5 py-1.5 text-xs text-neutral-400">
          <ShieldCheck className="h-4 w-4 text-amber-400" />
          <span>Multimodal consistency engine ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-500/30 bg-neutral-900/90 shadow-2xl backdrop-blur-md transition-all">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-3.5 bg-neutral-950/60">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-sm font-semibold tracking-tight text-neutral-100">
            Master Visual Anchor
          </h3>
          <span className="rounded-md border border-amber-500/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            Nano-Banana
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopyPrompt}
            title="Copy Master Prompt"
            className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-xs text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Prompt'}</span>
          </button>
          <button
            onClick={handleDownload}
            title="Download Master Image"
            className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-xs text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
          >
            <Download className="h-3 w-3" />
            <span className="hidden sm:inline">Save</span>
          </button>
          <button
            onClick={() => onEnlarge(product.masterImageUrl!, `${product.name} — Master Studio Shot`, product.masterPrompt)}
            title="Enlarge Image"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Main Image and DNA Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
        {/* Master Image */}
        <div className="md:col-span-6 lg:col-span-5 relative group bg-neutral-950 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-neutral-800">
          <img
            src={product.masterImageUrl}
            alt={`${product.name} Master Studio Render`}
            referrerPolicy="no-referrer"
            className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <button
              onClick={() => onEnlarge(product.masterImageUrl!, `${product.name} — Master Studio Shot`, product.masterPrompt)}
              className="flex items-center gap-1.5 rounded-lg bg-neutral-900/90 border border-neutral-700 px-3 py-1.5 text-xs text-neutral-200 backdrop-blur-md hover:bg-neutral-800"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Inspect Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Brand DNA Specs */}
        <div className="md:col-span-6 lg:col-span-7 p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                {product.category || 'Product'}
              </span>
              <span className="text-neutral-600">•</span>
              <span className="text-xs text-neutral-400">{product.vibe}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-neutral-100 mb-1">
              {product.name}
            </h2>
            {product.tagline && (
              <p className="text-xs italic text-amber-300/90 font-medium mb-3">
                "{product.tagline}"
              </p>
            )}
            <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3 mb-4">
              {product.description}
            </p>

            {/* Visual DNA Badges */}
            <div className="space-y-3 pt-2 border-t border-neutral-800/80">
              {/* Color Swatches */}
              <div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-neutral-400 mb-1.5">
                  <Palette className="h-3 w-3 text-amber-400" />
                  <span>Color Harmony</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.colorPalette.map((color, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-[11px]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-neutral-700"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-neutral-300">{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Distinctive Features */}
              {product.keyFeatures.length > 0 && (
                <div>
                  <span className="flex items-center gap-1 text-[11px] font-medium text-neutral-400 mb-1.5">
                    <Tag className="h-3 w-3 text-amber-400" />
                    <span>Visual Signatures</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.keyFeatures.map((feat, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-[11px] text-neutral-300"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Materials */}
              {product.materials.length > 0 && (
                <div>
                  <span className="flex items-center gap-1 text-[11px] font-medium text-neutral-400 mb-1.5">
                    <Layers className="h-3 w-3 text-amber-400" />
                    <span>Materials</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.materials.map((mat, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-[11px] text-neutral-300"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Consistency Lock Notice */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-neutral-300 flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-emerald-300 font-medium">Multimodal Consistency Active:</strong> Each advertising medium below will reference this master shot directly to preserve every curve, texture, and brand mark.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
