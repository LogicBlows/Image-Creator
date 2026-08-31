import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ShieldCheck,
  EyeOff,
  Layers,
  Zap,
  ArrowRight,
  Info,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { ProductData, MediumConfig, BrandCampaign } from './types';
import { INITIAL_MEDIUMS, PRESET_PRODUCTS } from './data/presets';
import { Header } from './components/Header';
import { ProductForm } from './components/ProductForm';
import { MasterProductCard } from './components/MasterProductCard';
import { MediumsGrid } from './components/MediumsGrid';
import { MediumModal } from './components/MediumModal';
import { CampaignDeckModal } from './components/CampaignDeckModal';
import { SavedCampaignsDrawer } from './components/SavedCampaignsDrawer';

const STORAGE_KEY = 'brand_builder_campaigns_v1';
const CURRENT_BRAND_KEY = 'brand_builder_current_v1';

export default function App() {
  // Initialize with the first preset as default
  const defaultPreset = PRESET_PRODUCTS[0];

  const [product, setProduct] = useState<ProductData>(() => {
    try {
      const saved = localStorage.getItem(CURRENT_BRAND_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load initial brand:', e);
    }
    return {
      id: `prod-${Date.now()}`,
      name: defaultPreset.name,
      category: defaultPreset.category,
      description: defaultPreset.description,
      tagline: defaultPreset.tagline,
      vibe: defaultPreset.vibe,
      keyFeatures: [...defaultPreset.keyFeatures],
      materials: [...defaultPreset.materials],
      colorPalette: [...defaultPreset.colorPalette],
      createdAt: Date.now(),
    };
  });

  const [mediums, setMediums] = useState<MediumConfig[]>(() => {
    return INITIAL_MEDIUMS.map((m) => ({ ...m }));
  });

  const [moodSetting, setMoodSetting] = useState<string>(
    'Evening twilight, warm city light reflections, subtle bokeh'
  );

  const [isRefining, setIsRefining] = useState<boolean>(false);
  const [isGeneratingMaster, setIsGeneratingMaster] = useState<boolean>(false);
  const [isRenderingAll, setIsRenderingAll] = useState<boolean>(false);

  const [savedCampaigns, setSavedCampaigns] = useState<BrandCampaign[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load saved campaigns:', e);
    }
    return [];
  });

  // Modal states
  const [enlargedItem, setEnlargedItem] = useState<{
    imageUrl: string;
    title: string;
    prompt?: string;
  } | null>(null);
  const [isDeckOpen, setIsDeckOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
  } | null>(null);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      setToast({ message, type });
      setTimeout(() => {
        setToast((curr) => (curr?.message === message ? null : curr));
      }, 4000);
    },
    []
  );

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(CURRENT_BRAND_KEY, JSON.stringify(product));
    } catch (e) {
      console.error('Error saving current brand:', e);
    }
  }, [product]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCampaigns));
    } catch (e) {
      console.error('Error saving campaigns list:', e);
    }
  }, [savedCampaigns]);

  // Save/Update campaign in saved list
  const persistCampaignToSaved = useCallback(
    (updatedProduct: ProductData, updatedMediums: MediumConfig[]) => {
      setSavedCampaigns((prev) => {
        const existingIdx = prev.findIndex((c) => c.product.id === updatedProduct.id);
        const newCampaign: BrandCampaign = {
          id: updatedProduct.id,
          product: updatedProduct,
          mediums: updatedMediums,
          updatedAt: Date.now(),
        };

        if (existingIdx >= 0) {
          const next = [...prev];
          next[existingIdx] = newCampaign;
          return next;
        } else {
          return [newCampaign, ...prev];
        }
      });
    },
    []
  );

  // 1. Refine Product Description & Extract DNA
  const handleRefineProduct = async () => {
    if (!product.description && !product.name) return;
    setIsRefining(true);
    try {
      const res = await fetch('/api/brand/refine-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawPrompt: product.description,
          existingName: product.name,
          existingCategory: product.category,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to refine product');
      }

      const refined = json.data;
      const updatedProduct: ProductData = {
        ...product,
        name: refined.name || product.name,
        category: refined.category || product.category,
        description: refined.description || product.description,
        tagline: refined.tagline || product.tagline,
        vibe: refined.vibe || product.vibe,
        keyFeatures: refined.keyFeatures || product.keyFeatures,
        materials: refined.materials || product.materials,
        colorPalette: refined.colorPalette || product.colorPalette,
        masterPrompt: refined.masterPrompt,
      };

      setProduct(updatedProduct);
      showToast('Brand DNA refined & optimized successfully!', 'success');
    } catch (error: any) {
      console.error(error);
      showToast(error.message || 'Error refining product', 'error');
    } finally {
      setIsRefining(false);
    }
  };

  // 2. Generate Master Product Shot (Nano-Banana)
  const handleGenerateMaster = async () => {
    if (!product.name || !product.description) {
      showToast('Please provide a product name and description', 'error');
      return;
    }

    setIsGeneratingMaster(true);
    try {
      const res = await fetch('/api/brand/generate-master', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to generate master shot');
      }

      const updatedProduct: ProductData = {
        ...product,
        masterImageUrl: json.imageUrl,
        masterImageBase64: json.base64,
        masterPrompt: json.promptUsed,
      };

      setProduct(updatedProduct);
      persistCampaignToSaved(updatedProduct, mediums);
      showToast('Master Studio Anchor generated with Nano-Banana!', 'success');
    } catch (error: any) {
      console.error(error);
      showToast(error.message || 'Error generating master shot', 'error');
    } finally {
      setIsGeneratingMaster(false);
    }
  };

  // 3. Render Individual Medium (Nano-Banana with Consistency)
  const handleRenderMedium = async (mediumId: string, customPrompt?: string) => {
    const medium = mediums.find((m) => m.id === mediumId);
    if (!medium) return;

    if (!product.masterImageUrl) {
      showToast('Please generate the Master Product Anchor first for visual consistency', 'error');
      return;
    }

    // Set medium to generating
    setMediums((prev) =>
      prev.map((m) =>
        m.id === mediumId ? { ...m, status: 'generating', error: undefined } : m
      )
    );

    try {
      const res = await fetch('/api/brand/generate-medium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          medium,
          masterImageBase64: product.masterImageBase64 || product.masterImageUrl,
          customPrompt,
          moodSetting,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || `Failed to render ${medium.title}`);
      }

      const updatedMediums = mediums.map((m) =>
        m.id === mediumId
          ? {
              ...m,
              status: 'success' as const,
              renderedImageUrl: json.imageUrl,
              renderedAt: Date.now(),
              customPrompt: customPrompt || m.customPrompt,
            }
          : m
      );

      setMediums(updatedMediums);
      persistCampaignToSaved(product, updatedMediums);
      showToast(`${medium.title} rendered successfully!`, 'success');
    } catch (error: any) {
      console.error(error);
      setMediums((prev) =>
        prev.map((m) =>
          m.id === mediumId
            ? { ...m, status: 'error', error: error.message || 'Generation failed' }
            : m
        )
      );
      showToast(`Error rendering ${medium.title}: ${error.message}`, 'error');
    }
  };

  // 4. Batch Render All Unrendered Mediums
  const handleRenderAll = async () => {
    if (!product.masterImageUrl) {
      showToast('Please generate the Master Product Anchor first', 'error');
      return;
    }

    setIsRenderingAll(true);
    showToast('Starting batch campaign render across all mediums...', 'info');

    let currentMediums = [...mediums];

    for (const medium of currentMediums) {
      if (medium.renderedImageUrl) continue; // Skip already rendered

      setMediums((prev) =>
        prev.map((m) => (m.id === medium.id ? { ...m, status: 'generating' } : m))
      );

      try {
        const res = await fetch('/api/brand/generate-medium', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            product,
            medium,
            masterImageBase64: product.masterImageBase64 || product.masterImageUrl,
            moodSetting,
          }),
        });

        const json = await res.json();
        if (res.ok && json.imageUrl) {
          currentMediums = currentMediums.map((m) =>
            m.id === medium.id
              ? {
                  ...m,
                  status: 'success',
                  renderedImageUrl: json.imageUrl,
                  renderedAt: Date.now(),
                }
              : m
          );
          setMediums(currentMediums);
        } else {
          currentMediums = currentMediums.map((m) =>
            m.id === medium.id
              ? { ...m, status: 'error', error: json.error || 'Failed' }
              : m
          );
          setMediums(currentMediums);
        }
      } catch (err: any) {
        console.error(`Error batch rendering ${medium.title}:`, err);
        currentMediums = currentMediums.map((m) =>
          m.id === medium.id
            ? { ...m, status: 'error', error: err.message || 'Failed' }
            : m
        );
        setMediums(currentMediums);
      }
    }

    persistCampaignToSaved(product, currentMediums);
    setIsRenderingAll(false);
    showToast('Batch campaign generation completed!', 'success');
  };

  // 5. Add Custom Medium
  const handleAddCustomMedium = (newMedium: MediumConfig) => {
    const updated = [...mediums, newMedium];
    setMediums(updated);
    persistCampaignToSaved(product, updated);
    showToast(`Added "${newMedium.title}" to campaign mediums`, 'success');
  };

  // 6. Reset Studio
  const handleReset = () => {
    if (confirm('Start a new product? Your saved campaigns will remain in the library.')) {
      const newPreset = PRESET_PRODUCTS[1];
      const newProd: ProductData = {
        id: `prod-${Date.now()}`,
        name: newPreset.name,
        category: newPreset.category,
        description: newPreset.description,
        tagline: newPreset.tagline,
        vibe: newPreset.vibe,
        keyFeatures: [...newPreset.keyFeatures],
        materials: [...newPreset.materials],
        colorPalette: [...newPreset.colorPalette],
        createdAt: Date.now(),
      };
      setProduct(newProd);
      setMediums(INITIAL_MEDIUMS.map((m) => ({ ...m })));
      showToast('Studio reset with a fresh workspace', 'info');
    }
  };

  // 7. Load Saved Campaign
  const handleLoadCampaign = (camp: BrandCampaign) => {
    setProduct(camp.product);
    setMediums(camp.mediums);
    setIsSavedOpen(false);
    showToast(`Loaded "${camp.product.name}" campaign`, 'success');
  };

  // 8. Delete Saved Campaign
  const handleDeleteCampaign = (id: string) => {
    setSavedCampaigns((prev) => prev.filter((c) => c.id !== id));
    showToast('Campaign removed from saved library', 'info');
  };

  const renderedCount = mediums.filter((m) => !!m.renderedImageUrl).length;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-400 selection:text-neutral-950">
      {/* Top Navigation */}
      <Header
        hasMasterImage={!!product.masterImageUrl}
        onOpenDeck={() => setIsDeckOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        savedCount={savedCampaigns.length}
        onReset={handleReset}
        renderedCount={renderedCount}
        totalMediums={mediums.length}
      />

      {/* Hero Banner / Consistency Protocol Bar */}
      <div className="border-b border-neutral-800/80 bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 py-3 px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-neutral-300">
              Model: <strong className="text-amber-300 font-mono">Nano-Banana (gemini-3.1-flash-lite-image)</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-neutral-400">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Multi-Medium Consistency Locked</span>
            </span>
            <span className="flex items-center gap-1 text-amber-400 font-medium">
              <EyeOff className="h-3.5 w-3.5" />
              <span>Zero People Guarantee</span>
            </span>
            <span className="hidden md:flex items-center gap-1 text-neutral-400">
              <Layers className="h-3.5 w-3.5 text-neutral-500" />
              <span>Multimodal Visual Anchor Pipeline</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Studio Body */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Step 1 & Master Card Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-neutral-950 font-bold text-xs">
              1
            </span>
            <h2 className="text-lg font-bold tracking-tight text-neutral-100">
              Product Definition & Master Studio Anchor
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Form Column */}
            <div className="lg:col-span-6">
              <ProductForm
                product={product}
                onChange={setProduct}
                onGenerateMaster={handleGenerateMaster}
                onRefineProduct={handleRefineProduct}
                isRefining={isRefining}
                isGeneratingMaster={isGeneratingMaster}
              />
            </div>

            {/* Master Render Preview Column */}
            <div className="lg:col-span-6 flex flex-col">
              <MasterProductCard
                product={product}
                onEnlarge={(imageUrl, title, prompt) =>
                  setEnlargedItem({ imageUrl, title, prompt })
                }
              />
            </div>
          </div>
        </section>

        {/* Step 2: Multi-Medium Campaign Visualizer */}
        <section className="space-y-4 pt-4 border-t border-neutral-800">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-neutral-950 font-bold text-xs">
                2
              </span>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-neutral-100">
                  Imagine Across Advertising Mediums
                </h2>
                <p className="text-xs text-neutral-400">
                  Billboards, broadsheet newspapers, social feeds, transit posters & retail displays
                </p>
              </div>
            </div>

            {product.masterImageUrl && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Ready: Master Product Shot is active reference</span>
              </div>
            )}
          </div>

          <MediumsGrid
            mediums={mediums}
            hasMasterImage={!!product.masterImageUrl}
            onRenderMedium={handleRenderMedium}
            onRenderAll={handleRenderAll}
            isRenderingAll={isRenderingAll}
            onEnlarge={(imageUrl, title, prompt) =>
              setEnlargedItem({ imageUrl, title, prompt })
            }
            onAddCustomMedium={handleAddCustomMedium}
            moodSetting={moodSetting}
            onMoodChange={setMoodSetting}
          />
        </section>
      </main>

      {/* Lightbox / High-Res Comparison Modal */}
      {enlargedItem && (
        <MediumModal
          isOpen={!!enlargedItem}
          onClose={() => setEnlargedItem(null)}
          imageUrl={enlargedItem.imageUrl}
          title={enlargedItem.title}
          prompt={enlargedItem.prompt}
          product={product}
        />
      )}

      {/* Campaign Deck / Lookbook Modal */}
      <CampaignDeckModal
        isOpen={isDeckOpen}
        onClose={() => setIsDeckOpen(false)}
        product={product}
        mediums={mediums}
      />

      {/* Saved Campaigns Library Drawer */}
      <SavedCampaignsDrawer
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedCampaigns={savedCampaigns}
        onLoadCampaign={handleLoadCampaign}
        onDeleteCampaign={handleDeleteCampaign}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-5 duration-200 ${
            toast.type === 'success'
              ? 'border-emerald-500/30 bg-neutral-900 text-emerald-300'
              : toast.type === 'error'
              ? 'border-red-500/30 bg-neutral-900 text-red-300'
              : 'border-amber-500/30 bg-neutral-900 text-amber-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 text-red-400" />
          ) : (
            <Info className="h-4 w-4 text-amber-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
