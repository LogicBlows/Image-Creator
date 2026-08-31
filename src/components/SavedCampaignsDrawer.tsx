import React from 'react';
import { X, Trash2, FolderOpen, Sparkles, Layers, Clock } from 'lucide-react';
import { BrandCampaign } from '../types';

interface SavedCampaignsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedCampaigns: BrandCampaign[];
  onLoadCampaign: (campaign: BrandCampaign) => void;
  onDeleteCampaign: (id: string) => void;
}

export const SavedCampaignsDrawer: React.FC<SavedCampaignsDrawerProps> = ({
  isOpen,
  onClose,
  savedCampaigns,
  onLoadCampaign,
  onDeleteCampaign,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-neutral-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full bg-neutral-900 border-l border-neutral-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-250">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-4 bg-neutral-950/70">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-neutral-100">
              Saved Brand Campaigns ({savedCampaigns.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Campaign List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedCampaigns.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center p-6 text-neutral-500">
              <Sparkles className="h-8 w-8 text-neutral-600 mb-2" />
              <p className="text-xs font-medium text-neutral-400">No saved brands yet</p>
              <p className="text-[11px] text-neutral-600 mt-1 max-w-[200px]">
                Brand campaigns you create and render will automatically be preserved here.
              </p>
            </div>
          ) : (
            savedCampaigns.map((camp) => {
              const renderedCount = camp.mediums.filter((m) => !!m.renderedImageUrl).length;
              return (
                <div
                  key={camp.id}
                  className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950/60 p-3.5 space-y-3 hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    {camp.product.masterImageUrl ? (
                      <img
                        src={camp.product.masterImageUrl}
                        alt={camp.product.name}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-lg object-cover border border-neutral-800 shrink-0"
                      />
                    ) : (
                      <div className="h-14 w-14 rounded-lg border border-neutral-800 bg-neutral-900 flex items-center justify-center text-neutral-600 shrink-0">
                        <Sparkles className="h-5 w-5" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-neutral-100 truncate">
                          {camp.product.name}
                        </h4>
                        <span className="text-[10px] text-neutral-500 flex items-center gap-1 font-mono">
                          <Clock className="h-2.5 w-2.5" />
                          {new Date(camp.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-amber-400/90 italic truncate">
                        {camp.product.tagline || camp.product.category}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                          <Layers className="h-3 w-3 text-amber-400" />
                          <span>{renderedCount} Mediums rendered</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-800/80 pt-2.5">
                    <button
                      onClick={() => onDeleteCampaign(camp.id)}
                      className="flex items-center gap-1 text-[11px] text-red-400/80 hover:text-red-300"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </button>

                    <button
                      onClick={() => onLoadCampaign(camp)}
                      className="flex items-center gap-1.5 rounded-lg bg-amber-400/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-400 hover:text-neutral-950 transition-colors"
                    >
                      <span>Load Studio</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
