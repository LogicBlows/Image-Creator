import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Filter,
  Sun,
  Moon,
  CloudSun,
  Zap,
  Play,
  RotateCw,
  Layers
} from 'lucide-react';
import { MediumConfig, MediumType, AspectRatioType } from '../types';
import { MediumCard } from './MediumCard';

interface MediumsGridProps {
  mediums: MediumConfig[];
  hasMasterImage: boolean;
  onRenderMedium: (mediumId: string, customPrompt?: string) => void;
  onRenderAll: () => void;
  isRenderingAll: boolean;
  onEnlarge: (imageUrl: string, title: string, prompt?: string) => void;
  onAddCustomMedium: (newMedium: MediumConfig) => void;
  moodSetting: string;
  onMoodChange: (mood: string) => void;
}

const MOOD_PRESETS = [
  { id: 'dusk', label: 'Dusk Urban Lights', icon: Moon, description: 'Evening twilight, warm city light reflections, subtle bokeh' },
  { id: 'golden', label: 'Golden Hour Sun', icon: Sun, description: 'Warm natural low-angle sun rays, rich soft shadows' },
  { id: 'studio', label: 'Clean High-Key Studio', icon: CloudSun, description: 'Bright architectural studio lighting, minimalist soft shadows' },
  { id: 'cyber', label: 'Cyberpunk Neon Night', icon: Zap, description: 'Deep obsidian shadows with vivid electric cyan & magenta neon accents' },
];

export const MediumsGrid: React.FC<MediumsGridProps> = ({
  mediums,
  hasMasterImage,
  onRenderMedium,
  onRenderAll,
  isRenderingAll,
  onEnlarge,
  onAddCustomMedium,
  moodSetting,
  onMoodChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddCustom, setShowAddCustom] = useState(false);

  // Form for custom medium
  const [customTitle, setCustomTitle] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [customGuidance, setCustomGuidance] = useState('');
  const [customAspect, setCustomAspect] = useState<AspectRatioType>('16:9');

  const filteredMediums = mediums.filter((m) => {
    if (selectedCategory === 'all') return true;
    return m.category === selectedCategory;
  });

  const renderedCount = mediums.filter((m) => !!m.renderedImageUrl).length;

  const handleCreateCustomMedium = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const newMedium: MediumConfig = {
      id: `custom-${Date.now()}`,
      type: 'custom',
      title: customTitle.trim(),
      badge: 'Custom Medium',
      category: 'custom',
      aspectRatio: customAspect,
      iconName: 'Sparkles',
      description: customDescription.trim() || `Custom advertising visualization for ${customTitle}`,
      promptGuidance: customGuidance.trim() || `Commercial photography of the product featured in a ${customTitle} setting. Product only, strictly no people or humans.`,
      status: 'idle',
    };

    onAddCustomMedium(newMedium);
    setCustomTitle('');
    setCustomDescription('');
    setCustomGuidance('');
    setShowAddCustom(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/70 p-4 sm:p-5 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold tracking-tight text-neutral-100">
                Advertising Campaign Mediums
              </h3>
              <span className="rounded-full bg-neutral-800 px-2.5 py-0.5 text-xs text-neutral-300">
                {renderedCount} of {mediums.length} Rendered
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Visualize your product across billboards, broadsheets, social feeds & transit with guaranteed consistency
            </p>
          </div>

          {/* Batch Generate Button */}
          <div className="flex items-center gap-2">
            <button
              id="add-custom-medium-btn"
              type="button"
              onClick={() => setShowAddCustom(true)}
              className="flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-2 text-xs font-medium text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Custom Medium</span>
            </button>

            <button
              id="render-all-mediums-btn"
              type="button"
              onClick={onRenderAll}
              disabled={isRenderingAll || !hasMasterImage}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-md transition-all ${
                !hasMasterImage
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : isRenderingAll
                  ? 'bg-amber-400/20 text-amber-300 cursor-wait'
                  : 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 hover:brightness-110 shadow-amber-500/20'
              }`}
            >
              {isRenderingAll ? (
                <>
                  <RotateCw className="h-3.5 w-3.5 animate-spin" />
                  <span>Batch Rendering Mediums...</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Render All Mediums (Nano-Banana)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Filters and Mood row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-neutral-800/80 pt-3">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-neutral-400 mr-1 flex items-center gap-1">
              <Filter className="h-3 w-3" /> Filter:
            </span>
            {['all', 'outdoor', 'print', 'digital', 'retail', 'packaging', 'custom'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                  selectedCategory === cat
                    ? 'bg-neutral-100 text-neutral-950 font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Lighting & Mood Atmosphere selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-neutral-400 mr-1">Atmosphere:</span>
            <div className="flex items-center gap-1">
              {MOOD_PRESETS.map((m) => {
                const Icon = m.icon;
                const isSelected = moodSetting === m.description;
                return (
                  <button
                    key={m.id}
                    type="button"
                    title={`${m.label}: ${m.description}`}
                    onClick={() => onMoodChange(m.description)}
                    className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all ${
                      isSelected
                        ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span className="hidden md:inline">{m.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Medium Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredMediums.map((medium) => (
          <MediumCard
            key={medium.id}
            medium={medium}
            hasMasterImage={hasMasterImage}
            onRender={onRenderMedium}
            onEnlarge={onEnlarge}
          />
        ))}
      </div>

      {/* Add Custom Medium Modal */}
      {showAddCustom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <h3 className="text-base font-semibold text-neutral-100 mb-1">
              Add Custom Advertising Medium
            </h3>
            <p className="text-xs text-neutral-400 mb-4">
              Specify any custom medium (e.g. Airport Lightbox, Coffee Cup Sleeve, Times Square LED Screen)
            </p>

            <form onSubmit={handleCreateCustomMedium} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Medium Name <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Airport Terminal Lightbox, Neon Cyberpunk Poster..."
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(['1:1', '16:9', '3:4', '4:3', '9:16'] as AspectRatioType[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setCustomAspect(r)}
                      className={`rounded-lg border py-1.5 text-xs font-medium transition-all ${
                        customAspect === r
                          ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                          : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Environment & Art Direction Guidance
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the physical environment, lighting, surrounding architectural materials..."
                  value={customGuidance}
                  onChange={(e) => setCustomGuidance(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 p-3 text-xs text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustom(false)}
                  className="rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2 text-xs font-medium text-neutral-300 hover:bg-neutral-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-neutral-950 hover:bg-amber-300 shadow-md"
                >
                  Add Medium
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
