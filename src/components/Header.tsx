import React from 'react';
import { Sparkles, Layers, BookOpen, RotateCcw, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  hasMasterImage: boolean;
  onOpenDeck: () => void;
  onOpenSaved: () => void;
  savedCount: number;
  onReset: () => void;
  renderedCount: number;
  totalMediums: number;
}

export const Header: React.FC<HeaderProps> = ({
  hasMasterImage,
  onOpenDeck,
  onOpenSaved,
  savedCount,
  onReset,
  renderedCount,
  totalMediums,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-neutral-950 shadow-md shadow-amber-500/20 font-bold text-lg tracking-tight">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold tracking-tight text-neutral-100 sm:text-xl">
                Brand Builder
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                Nano-Banana
              </span>
            </div>
            <p className="hidden text-xs text-neutral-400 sm:block">
              Multi-Medium Campaign Visualizer with Product Consistency Engine
            </p>
          </div>
        </div>

        {/* Action controls & consistency status */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Consistency Lock Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-1.5 text-xs text-neutral-300">
            <ShieldCheck className={`h-4 w-4 ${hasMasterImage ? 'text-emerald-400' : 'text-neutral-500'}`} />
            <span>Consistency:</span>
            <span className={hasMasterImage ? 'font-medium text-emerald-400' : 'text-neutral-400'}>
              {hasMasterImage ? 'Master Anchor Locked' : 'Awaiting Master Shot'}
            </span>
          </div>

          {/* Campaign progress indicator */}
          {hasMasterImage && (
            <div className="hidden sm:flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-1.5 text-xs text-neutral-300">
              <Layers className="h-4 w-4 text-amber-400" />
              <span>
                Campaign: <strong className="text-neutral-100">{renderedCount}</strong> / {totalMediums}
              </span>
            </div>
          )}

          {/* Campaign Deck / Lookbook button */}
          <button
            id="open-campaign-deck-btn"
            onClick={onOpenDeck}
            disabled={renderedCount === 0 && !hasMasterImage}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              renderedCount > 0 || hasMasterImage
                ? 'bg-amber-400 text-neutral-950 hover:bg-amber-300 shadow-sm shadow-amber-400/20'
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed opacity-60'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Campaign</span> Deck
          </button>

          {/* Saved Campaigns button */}
          <button
            id="open-saved-campaigns-btn"
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
          >
            <span>Saved</span>
            {savedCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-neutral-950">
                {savedCount}
              </span>
            )}
          </button>

          {/* Reset button */}
          <button
            id="reset-campaign-btn"
            onClick={onReset}
            title="Start New Product"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
