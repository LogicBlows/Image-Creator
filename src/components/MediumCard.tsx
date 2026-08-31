import React, { useState } from 'react';
import {
  Sparkles,
  Download,
  RotateCw,
  Maximize2,
  Sliders,
  EyeOff,
  Layers,
  ChevronDown,
  ChevronUp,
  AlertCircle
} from 'lucide-react';
import { MediumConfig } from '../types';

interface MediumCardProps {
  medium: MediumConfig;
  hasMasterImage: boolean;
  onRender: (mediumId: string, customPrompt?: string) => void;
  onEnlarge: (imageUrl: string, title: string, prompt?: string) => void;
}

export const MediumCard: React.FC<MediumCardProps> = ({
  medium,
  hasMasterImage,
  onRender,
  onEnlarge,
}) => {
  const [showPromptEdit, setShowPromptEdit] = useState(false);
  const [customPrompt, setCustomPrompt] = useState(medium.customPrompt || '');

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!medium.renderedImageUrl) return;
    const a = document.createElement('a');
    a.href = medium.renderedImageUrl;
    a.download = `${medium.id}-campaign-shot.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getAspectRatioClass = (ratio: string) => {
    switch (ratio) {
      case '16:9':
        return 'aspect-video';
      case '3:4':
        return 'aspect-[3/4]';
      case '4:3':
        return 'aspect-[4/3]';
      case '9:16':
        return 'aspect-[9/16]';
      case '1:1':
      default:
        return 'aspect-square';
    }
  };

  return (
    <div
      id={`medium-card-${medium.id}`}
      className={`group flex flex-col rounded-2xl border transition-all duration-300 backdrop-blur-sm overflow-hidden ${
        medium.renderedImageUrl
          ? 'border-neutral-700/80 bg-neutral-900/90 shadow-xl'
          : medium.status === 'generating'
          ? 'border-amber-400/50 bg-neutral-900/90 shadow-amber-500/10 shadow-xl'
          : 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 hover:bg-neutral-900/80'
      }`}
    >
      {/* Top Card Header */}
      <div className="flex items-center justify-between border-b border-neutral-800/80 px-4 py-3 bg-neutral-950/60">
        <div className="flex items-center gap-2 min-w-0">
          <h4 className="text-sm font-semibold tracking-tight text-neutral-100 truncate">
            {medium.title}
          </h4>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="rounded-md border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-[10px] font-medium text-neutral-400">
            {medium.aspectRatio}
          </span>
          <span className="rounded-md border border-amber-500/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
            {medium.badge}
          </span>
        </div>
      </div>

      {/* Visual Canvas / Render Area */}
      <div className="relative w-full bg-neutral-950 flex items-center justify-center overflow-hidden">
        {medium.status === 'generating' ? (
          <div className={`w-full ${getAspectRatioClass(medium.aspectRatio)} flex flex-col items-center justify-center p-6 text-center bg-neutral-950 relative overflow-hidden`}>
            {/* Animated background scanning bar */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/10 to-transparent animate-pulse" />
            <div className="h-10 w-10 rounded-full border-2 border-amber-400 border-t-transparent animate-spin mb-3 z-10" />
            <span className="text-xs font-semibold text-amber-300 z-10">
              Rendering with Nano-Banana...
            </span>
            <span className="text-[11px] text-neutral-400 mt-1 max-w-[200px] z-10">
              Injecting master consistency & zero-people constraints
            </span>
          </div>
        ) : medium.renderedImageUrl ? (
          <div
            className={`w-full ${getAspectRatioClass(medium.aspectRatio)} relative cursor-pointer group/img overflow-hidden`}
            onClick={() =>
              onEnlarge(
                medium.renderedImageUrl!,
                medium.title,
                medium.customPrompt || medium.promptGuidance
              )
            }
          >
            <img
              src={medium.renderedImageUrl}
              alt={medium.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
            />
            {/* Hover overlay actions */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-between p-3.5">
              <span className="flex items-center gap-1 text-xs text-neutral-200 bg-neutral-900/80 px-2.5 py-1 rounded-lg border border-neutral-700/80">
                <Maximize2 className="h-3 w-3 text-amber-400" />
                <span>Click to Expand</span>
              </span>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1 text-xs text-neutral-200 bg-neutral-900/90 hover:bg-neutral-800 px-2.5 py-1 rounded-lg border border-neutral-700"
              >
                <Download className="h-3 w-3" />
                <span>Save</span>
              </button>
            </div>
          </div>
        ) : (
          <div className={`w-full ${getAspectRatioClass(medium.aspectRatio)} flex flex-col items-center justify-center p-5 text-center bg-neutral-950/70 border-b border-neutral-800/80`}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 mb-2">
              <Layers className="h-5 w-5 text-neutral-400" />
            </div>
            <p className="text-xs text-neutral-400 max-w-[240px] line-clamp-2 leading-relaxed">
              {medium.description}
            </p>
          </div>
        )}
      </div>

      {/* Error state if any */}
      {medium.status === 'error' && (
        <div className="mx-3 my-2 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-xs text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
          <div className="flex-1">
            <span className="font-semibold">Generation Failed: </span>
            <span>{medium.error || 'Please try again.'}</span>
          </div>
        </div>
      )}

      {/* Card Footer & Controls */}
      <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
        {/* Art direction collapsible input */}
        <div>
          <button
            type="button"
            onClick={() => setShowPromptEdit(!showPromptEdit)}
            className="flex items-center justify-between w-full text-[11px] font-medium text-neutral-400 hover:text-neutral-200 transition-colors py-1"
          >
            <span className="flex items-center gap-1">
              <Sliders className="h-3 w-3 text-amber-400" />
              <span>{showPromptEdit ? 'Hide Art Direction' : 'Custom Art Direction'}</span>
            </span>
            {showPromptEdit ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>

          {showPromptEdit && (
            <div className="mt-2 space-y-1.5 animate-in fade-in duration-150">
              <textarea
                rows={2}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., Sunset dusk lighting, wet asphalt reflections, modern architecture..."
                className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-2 text-xs text-neutral-200 placeholder-neutral-600 focus:border-amber-400 focus:outline-none resize-none"
              />
              <p className="text-[10px] text-neutral-500">
                Default context: {medium.promptGuidance.slice(0, 75)}...
              </p>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-1">
          <button
            id={`render-medium-btn-${medium.id}`}
            type="button"
            onClick={() => onRender(medium.id, customPrompt)}
            disabled={medium.status === 'generating' || !hasMasterImage}
            className={`w-full flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-semibold transition-all ${
              !hasMasterImage
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                : medium.status === 'generating'
                ? 'bg-amber-400/20 text-amber-300 cursor-wait'
                : medium.renderedImageUrl
                ? 'border border-neutral-700 bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white'
                : 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 hover:brightness-110 shadow-sm shadow-amber-400/20'
            }`}
          >
            {medium.status === 'generating' ? (
              <>
                <RotateCw className="h-3.5 w-3.5 animate-spin" />
                <span>Synthesizing...</span>
              </>
            ) : medium.renderedImageUrl ? (
              <>
                <RotateCw className="h-3.5 w-3.5" />
                <span>Re-Render Medium</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Render with Nano-Banana</span>
              </>
            )}
          </button>

          {!hasMasterImage && (
            <p className="text-[10px] text-neutral-500 text-center mt-1">
              Generate Master Product Anchor first
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
