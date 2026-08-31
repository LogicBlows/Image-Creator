import React, { useState } from 'react';
import { Sparkles, Wand2, Plus, X, Tag, Palette, Check, Layers, EyeOff, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { ProductData, ColorSwatch } from '../types';
import { PRESET_PRODUCTS, BrandPreset } from '../data/presets';

interface ProductFormProps {
  product: ProductData;
  onChange: (product: ProductData) => void;
  onGenerateMaster: () => void;
  onRefineProduct: () => void;
  isRefining: boolean;
  isGeneratingMaster: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onChange,
  onGenerateMaster,
  onRefineProduct,
  isRefining,
  isGeneratingMaster,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [newFeature, setNewFeature] = useState('');
  const [newMaterial, setNewMaterial] = useState('');
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#3b82f6');
  const [showAddColor, setShowAddColor] = useState(false);

  const handleSelectPreset = (preset: BrandPreset) => {
    onChange({
      ...product,
      name: preset.name,
      category: preset.category,
      tagline: preset.tagline,
      description: preset.description,
      vibe: preset.vibe,
      keyFeatures: [...preset.keyFeatures],
      materials: [...preset.materials],
      colorPalette: [...preset.colorPalette],
      masterImageUrl: undefined,
      masterImageBase64: undefined,
    });
  };

  const addFeature = () => {
    if (newFeature.trim() && !product.keyFeatures.includes(newFeature.trim())) {
      onChange({
        ...product,
        keyFeatures: [...product.keyFeatures, newFeature.trim()],
      });
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    onChange({
      ...product,
      keyFeatures: product.keyFeatures.filter((_, i) => i !== index),
    });
  };

  const addMaterial = () => {
    if (newMaterial.trim() && !product.materials.includes(newMaterial.trim())) {
      onChange({
        ...product,
        materials: [...product.materials, newMaterial.trim()],
      });
      setNewMaterial('');
    }
  };

  const removeMaterial = (index: number) => {
    onChange({
      ...product,
      materials: product.materials.filter((_, i) => i !== index),
    });
  };

  const addColor = () => {
    if (newColorName.trim()) {
      onChange({
        ...product,
        colorPalette: [
          ...product.colorPalette,
          { name: newColorName.trim(), hex: newColorHex },
        ],
      });
      setNewColorName('');
      setShowAddColor(false);
    }
  };

  const removeColor = (index: number) => {
    onChange({
      ...product,
      colorPalette: product.colorPalette.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-5 shadow-xl sm:p-6 backdrop-blur-sm">
      {/* Top Presets bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Inspiring Product Presets
          </label>
          <span className="text-xs text-neutral-500">Click to instantly populate</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_PRODUCTS.map((preset) => {
            const isSelected = product.name === preset.name;
            return (
              <button
                key={preset.id}
                id={`preset-${preset.id}`}
                onClick={() => handleSelectPreset(preset)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-amber-400 bg-amber-400/10 text-amber-300 shadow-sm shadow-amber-400/10'
                    : 'border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800'
                }`}
              >
                {isSelected && <Check className="h-3 w-3 text-amber-400" />}
                <span>{preset.name}</span>
                <span className="text-[10px] text-neutral-500 font-normal">({preset.category.split(' ')[0]})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="space-y-4">
        {/* Name and Category Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Brand & Product Name <span className="text-amber-400">*</span>
            </label>
            <input
              id="product-name-input"
              type="text"
              value={product.name}
              onChange={(e) => onChange({ ...product, name: e.target.value })}
              placeholder="e.g. LUMEN Cold Brew, SOLIS Chronograph..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
            />
          </div>

          <div className="sm:col-span-5">
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Category
            </label>
            <input
              id="product-category-input"
              type="text"
              value={product.category}
              onChange={(e) => onChange({ ...product, category: e.target.value })}
              placeholder="e.g. Beverage, Consumer Tech, Skincare..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
            />
          </div>
        </div>

        {/* Product Description */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-medium text-neutral-300">
              Product Description & Physical Form <span className="text-amber-400">*</span>
            </label>
            <button
              id="ai-refine-btn"
              type="button"
              onClick={onRefineProduct}
              disabled={isRefining || !product.description}
              className={`flex items-center gap-1 text-xs font-medium transition-colors ${
                isRefining
                  ? 'text-amber-400 animate-pulse'
                  : product.description
                  ? 'text-amber-400 hover:text-amber-300'
                  : 'text-neutral-600 cursor-not-allowed'
              }`}
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>{isRefining ? 'Polishing DNA...' : 'AI Refine & Polish DNA'}</span>
            </button>
          </div>
          <textarea
            id="product-description-input"
            rows={3}
            value={product.description}
            onChange={(e) => onChange({ ...product, description: e.target.value })}
            placeholder="Describe the physical appearance, silhouette, finishes, geometry, materials, and distinctive logo marks..."
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors resize-none"
          />
        </div>

        {/* Tagline and Vibe Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Marketing Tagline
            </label>
            <input
              id="product-tagline-input"
              type="text"
              value={product.tagline}
              onChange={(e) => onChange({ ...product, tagline: e.target.value })}
              placeholder="e.g. Pure Energy. Zero Noise."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Brand Vibe / Aesthetic Mood
            </label>
            <input
              id="product-vibe-input"
              type="text"
              value={product.vibe}
              onChange={(e) => onChange({ ...product, vibe: e.target.value })}
              placeholder="e.g. Minimalist Industrial Luxury, Nordic Clean..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
            />
          </div>
        </div>

        {/* Toggle Advanced DNA Details */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span>{showAdvanced ? 'Hide' : 'Customize'} Visual Signature (Colors, Materials & Key Features)</span>
          </button>
        </div>

        {showAdvanced && (
          <div className="space-y-4 rounded-xl border border-neutral-800/80 bg-neutral-950/50 p-4 animate-in fade-in duration-200">
            {/* Color Palette */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-300">
                  <Palette className="h-3.5 w-3.5 text-amber-400" />
                  <span>Color Palette</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowAddColor(!showAddColor)}
                  className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Color</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {product.colorPalette.map((color, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-xs"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-neutral-700 shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="font-medium text-neutral-200">{color.name}</span>
                    <span className="text-[10px] text-neutral-500">{color.hex}</span>
                    <button
                      type="button"
                      onClick={() => removeColor(idx)}
                      className="text-neutral-500 hover:text-neutral-300 ml-1"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}

                {showAddColor && (
                  <div className="flex items-center gap-2 rounded-lg border border-amber-500/40 bg-neutral-900 p-1.5">
                    <input
                      type="color"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Color name"
                      value={newColorName}
                      onChange={(e) => setNewColorName(e.target.value)}
                      className="w-24 rounded border border-neutral-700 bg-neutral-950 px-2 py-0.5 text-xs text-neutral-200 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addColor}
                      className="rounded bg-amber-400 px-2 py-0.5 text-xs font-semibold text-neutral-950 hover:bg-amber-300"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Key Features & Distinguishing Marks */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-300 mb-2">
                <Tag className="h-3.5 w-3.5 text-amber-400" />
                <span>Distinctive Physical Features & Logos</span>
              </label>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                {product.keyFeatures.map((feat, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-xs text-neutral-200"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() => removeFeature(idx)}
                      className="text-neutral-500 hover:text-neutral-300"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="e.g. Anodized knurled ring, geometric prism crest..."
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-600 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:bg-neutral-700"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Feature</span>
                </button>
              </div>
            </div>

            {/* Materials List */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-300 mb-2">
                <Layers className="h-3.5 w-3.5 text-amber-400" />
                <span>Materials & Finishes</span>
              </label>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                {product.materials.map((mat, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-xs text-neutral-200"
                  >
                    <span>{mat}</span>
                    <button
                      type="button"
                      onClick={() => removeMaterial(idx)}
                      className="text-neutral-500 hover:text-neutral-300"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="e.g. Brushed Titanium, Fluted Amber Glass, Matte Carbon..."
                  value={newMaterial}
                  onChange={(e) => setNewMaterial(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMaterial())}
                  className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-600 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addMaterial}
                  className="flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:bg-neutral-700"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Material</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Strict Negative Constraint Notice */}
        <div className="flex items-center justify-between rounded-xl border border-neutral-800/90 bg-neutral-950/70 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-neutral-300">
            <EyeOff className="h-4 w-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-neutral-100 font-medium">Negative Constraint Locked:</strong> Zero people, zero humans, zero body parts in all images.
            </span>
          </div>
          <div className="flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Active</span>
          </div>
        </div>

        {/* Master Shot Trigger Button */}
        <div className="pt-2">
          <button
            id="generate-master-btn"
            type="button"
            onClick={onGenerateMaster}
            disabled={isGeneratingMaster || !product.name || !product.description}
            className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 font-semibold text-sm transition-all shadow-lg ${
              isGeneratingMaster || !product.name || !product.description
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-neutral-950 hover:brightness-110 shadow-amber-500/20 active:scale-[0.99]'
            }`}
          >
            {isGeneratingMaster ? (
              <>
                <div className="h-4 w-4 rounded-full border-2 border-neutral-950 border-t-transparent animate-spin" />
                <span>Generating Master Product Anchor with Nano-Banana...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>
                  {product.masterImageUrl
                    ? 'Regenerate Master Studio Product Anchor (Nano-Banana)'
                    : '1. Generate Master Studio Product Anchor (Nano-Banana)'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
