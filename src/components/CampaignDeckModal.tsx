import React from 'react';
import {
  X,
  Download,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Palette,
  Layers,
  Tag,
  Printer
} from 'lucide-react';
import { ProductData, MediumConfig } from '../types';

interface CampaignDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductData;
  mediums: MediumConfig[];
}

export const CampaignDeckModal: React.FC<CampaignDeckModalProps> = ({
  isOpen,
  onClose,
  product,
  mediums,
}) => {
  if (!isOpen) return null;

  const renderedMediums = mediums.filter((m) => !!m.renderedImageUrl);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadAll = () => {
    // Trigger download for each rendered image
    if (product.masterImageUrl) {
      const a = document.createElement('a');
      a.href = product.masterImageUrl;
      a.download = `${product.name.toLowerCase().replace(/\s+/g, '-')}-00-master-shot.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    renderedMediums.forEach((m, idx) => {
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = m.renderedImageUrl!;
        a.download = `${product.name.toLowerCase().replace(/\s+/g, '-')}-${String(idx + 1).padStart(2, '0')}-${m.id}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }, (idx + 1) * 350);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-neutral-950/95 backdrop-blur-lg animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative flex flex-col w-full max-w-6xl max-h-[92vh] rounded-3xl border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden my-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-6 py-4 bg-neutral-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-neutral-950 font-bold">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                <span>{product.name}</span>
                <span className="text-xs font-normal text-neutral-400">— Brand Campaign Lookbook</span>
              </h2>
              <p className="text-xs text-neutral-400">
                Full-spectrum multi-medium campaign powered by Nano-Banana consistency engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-2 text-xs font-medium text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              onClick={handleDownloadAll}
              className="flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-semibold text-neutral-950 hover:bg-amber-300 transition-colors shadow-md shadow-amber-400/20"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Campaign Assets ({renderedMediums.length + (product.masterImageUrl ? 1 : 0)})</span>
            </button>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-100 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Campaign Deck Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-neutral-950">
          {/* Cover & Brand DNA Hero section */}
          <div className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{product.category} • {product.vibe}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-100">
                  {product.name}
                </h1>

                {product.tagline && (
                  <p className="text-base font-serif italic text-amber-300/90">
                    "{product.tagline}"
                  </p>
                )}

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {product.description}
                </p>

                {/* Color & Material specs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-800">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5 mb-2">
                      <Palette className="h-3.5 w-3.5 text-amber-400" /> Color Architecture
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.colorPalette.map((c, i) => (
                        <div key={i} className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs">
                          <span className="h-3 w-3 rounded-full border border-neutral-700" style={{ backgroundColor: c.hex }} />
                          <span className="text-neutral-200 font-medium">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5 mb-2">
                      <Layers className="h-3.5 w-3.5 text-amber-400" /> Key Materials
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.materials.map((m, i) => (
                        <span key={i} className="rounded-lg border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs text-neutral-300">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Master studio hero card */}
              <div className="md:col-span-5 flex flex-col items-center justify-center">
                {product.masterImageUrl ? (
                  <div className="relative group overflow-hidden rounded-2xl border border-amber-500/40 bg-neutral-900 shadow-2xl w-full max-w-sm">
                    <img
                      src={product.masterImageUrl}
                      alt="Master Studio Hero"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-square object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-3 bg-neutral-950/80 backdrop-blur-md border-t border-neutral-800 flex items-center justify-between text-xs">
                      <span className="font-semibold text-neutral-200">Master Studio Anchor</span>
                      <span className="text-amber-300 font-mono text-[10px]">Nano-Banana</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-neutral-500 border border-dashed border-neutral-800 rounded-2xl w-full">
                    No Master Shot generated yet
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mediums Exhibition Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight text-neutral-100">
                Multi-Medium Brand Visualizations
              </h3>
              <span className="text-xs text-neutral-400">
                {renderedMediums.length} Mediums Captured • Strict Zero-People Verification
              </span>
            </div>

            {renderedMediums.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-800 p-8 text-center text-neutral-400 text-xs">
                No medium renders completed yet. Return to studio and click "Render All Mediums".
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {renderedMediums.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900/80 overflow-hidden shadow-lg"
                  >
                    <div className="relative bg-neutral-950 flex items-center justify-center overflow-hidden">
                      <img
                        src={m.renderedImageUrl}
                        alt={m.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover max-h-[340px]"
                      />
                      <span className="absolute top-3 left-3 rounded-md bg-neutral-950/80 border border-neutral-800 px-2 py-0.5 text-[10px] font-semibold text-amber-300 backdrop-blur-md">
                        {m.badge}
                      </span>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-neutral-100">{m.title}</h4>
                        <span className="text-[10px] text-neutral-500 font-mono">{m.aspectRatio}</span>
                      </div>
                      <p className="text-xs text-neutral-400 line-clamp-2">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
