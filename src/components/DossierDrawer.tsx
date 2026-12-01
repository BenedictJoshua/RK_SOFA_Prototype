import { Trash2, X, FileText, Package } from 'lucide-react';
import type {
  CommissionSubmission,
  SavedSpecification,
  SwatchTrunkOrder,
} from '../types/rksofa';

interface DossierDrawerProps {
  open: boolean;
  onClose: () => void;
  savedSpecs: SavedSpecification[];
  commissions: CommissionSubmission[];
  trunkOrders: SwatchTrunkOrder[];
  onRemoveSpec: (id: string) => void;
  onConsultWithSpec: (spec: SavedSpecification) => void;
}

export function DossierDrawer({
  open,
  onClose,
  savedSpecs,
  commissions,
  trunkOrders,
  onRemoveSpec,
  onConsultWithSpec,
}: DossierDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Client Specification Dossier"
    >
      <div className="w-full max-w-md bg-surface h-full shadow-2xl border-l border-outline-variant/40 flex flex-col">
        <div className="px-6 py-5 border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-low">
          <div>
            <span className="font-label-caps text-[10px] uppercase tracking-[0.22em] text-secondary block">
              RK SOFA · Guntur Desk
            </span>
            <h2 className="font-headline-sm text-[22px] text-on-surface">
              Your Custom Dossier
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Close dossier drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-2">
              <span className="font-label-caps text-[11px] uppercase tracking-[0.2em] text-secondary">
                Saved Customisations ({savedSpecs.length})
              </span>
            </div>
            {savedSpecs.length === 0 ? (
              <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
                No custom specifications saved yet. Use “Configure & Enquire” on any sofa or bar stool to tailor sizes and colour palettes.
              </p>
            ) : (
              <div className="space-y-3">
                {savedSpecs.map((spec) => (
                  <div
                    key={spec.id}
                    className="p-4 bg-surface-container-low border border-outline-variant/30 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary">
                          {spec.sofaCode}
                        </span>
                        <h3 className="font-title-editorial text-[17px] text-on-surface">
                          {spec.sofaName}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveSpec(spec.id)}
                        className="p-1.5 text-outline hover:text-error transition-colors cursor-pointer"
                        aria-label={`Remove ${spec.sofaName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-on-surface-variant">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-outline/30"
                        style={{ backgroundColor: spec.swatchHex }}
                      />
                      <span>{spec.swatchName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {spec.lengthCm}×{spec.depthCm}cm
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25">
                      <span className="font-label-caps text-[12px] font-semibold text-on-surface tabular-nums">
                        Est. ₹{spec.estimatedPriceInr.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onConsultWithSpec(spec)}
                        className="font-label-caps text-[10px] uppercase tracking-[0.18em] text-secondary hover:text-primary border-b border-secondary pb-0.5 cursor-pointer"
                      >
                        Book Inquiry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-2">
              <span className="font-label-caps text-[11px] uppercase tracking-[0.2em] text-secondary flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                Active Inquiries ({commissions.length})
              </span>
            </div>
            {commissions.length === 0 ? (
              <p className="font-body-md text-[13px] text-on-surface-variant">
                No custom inquiries submitted in this session.
              </p>
            ) : (
              <div className="space-y-3">
                {commissions.map((c) => (
                  <div
                    key={c.reference}
                    className="p-4 bg-surface border border-outline-variant/30 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary">
                        {c.reference}
                      </span>
                      <span className="font-label-caps text-[10px] text-outline tabular-nums">
                        {c.submittedAt}
                      </span>
                    </div>
                    <p className="font-title-editorial text-[15px] text-on-surface">
                      {c.clientTitle} {c.clientName}
                    </p>
                    <p className="font-body-md text-[12px] text-on-surface-variant">
                      {c.archetype} · {c.modality}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {trunkOrders.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-2">
                <span className="font-label-caps text-[11px] uppercase tracking-[0.2em] text-secondary flex items-center gap-2">
                  <Package className="w-3.5 h-3.5" />
                  Swatch Shade Books ({trunkOrders.length})
                </span>
              </div>
              <div className="space-y-3">
                {trunkOrders.map((t) => (
                  <div
                    key={t.reference}
                    className="p-4 bg-surface border border-outline-variant/30 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary">
                        {t.reference}
                      </span>
                      <span className="font-label-caps text-[10px] text-outline">
                        Local Courier
                      </span>
                    </div>
                    <p className="font-title-editorial text-[15px] text-on-surface">
                      {t.recipient}
                    </p>
                    <p className="font-body-md text-[12px] text-on-surface-variant">
                      {t.address}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
