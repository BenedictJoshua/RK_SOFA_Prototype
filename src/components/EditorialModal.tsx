import { useState } from 'react';
import { Download, FileCheck, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export type EditorialModalMode =
  | null
  | { type: 'trade-folio' }
  | { type: 'journal' }
  | { type: 'archive' }
  | { type: 'private-client-services' }
  | { type: 'legal-privacy' };

interface EditorialModalProps {
  mode: EditorialModalMode;
  onClose: () => void;
  onGoToContact: () => void;
}

export function EditorialModal({
  mode,
  onClose,
  onGoToContact,
}: EditorialModalProps) {
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  if (!mode) return null;

  const triggerBriefDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedFile(filename);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-primary/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface shadow-2xl border border-outline-variant/40">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-5 bg-surface/95 backdrop-blur-md border-b border-outline-variant/30">
          <span className="font-label-caps text-[11px] uppercase tracking-[0.24em] text-secondary">
            {mode.type === 'trade-folio' && 'Architectural & Interior Design Specification Folio'}
            {mode.type === 'journal' && 'RK SOFA · Made in India Craftsmanship'}
            {mode.type === 'archive' && 'Completed Projects · Guntur, Vijayawada, Tenali & Hyderabad'}
            {mode.type === 'private-client-services' && 'Service Regions & On-Site Installation'}
            {mode.type === 'legal-privacy' && 'Warranty & Client Privacy'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-10">
          {mode.type === 'trade-folio' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-headline-md text-[28px] text-on-surface">
                  Custom Sofa, Bar Stool &amp; Colour Palette Guide
                </h3>
                <p className="font-body-md text-[14px] text-on-surface-variant mt-2 leading-relaxed">
                  Prepared for homeowners, interior designers, and architects across Guntur, Vijayawada, Tenali, and Hyderabad.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: '2025 Custom Sofa & Home Theatre Spec Sheet',
                    meta: 'L-Shape · Power Recliners · Theatre Beds · Made in India',
                    filename: 'RK_SOFA_Guntur_Sofa_Theatre_Specs.txt',
                  },
                  {
                    title: 'Bar Stools & Custom Colour Palette Index',
                    meta: 'PU Leather · Bouclé · Velvet · Brushed Gold & Matte Black',
                    filename: 'RK_SOFA_Bar_Stools_Colour_Palette.txt',
                  },
                ].map((doc) => (
                  <div
                    key={doc.filename}
                    className="p-6 bg-surface-container-low border border-outline-variant/30 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-title-editorial text-[18px] text-on-surface">
                        {doc.title}
                      </h4>
                      <p className="font-label-caps text-[11px] uppercase tracking-wider text-secondary mt-1">
                        {doc.meta}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        triggerBriefDownload(
                          doc.filename,
                          `RK SOFA — ${doc.title}\n${doc.meta}\n\nMade in India\nStore Address: ${STORE_INFO.storeAddress}\nPhone / WhatsApp: ${STORE_INFO.phoneRaw}\nInstagram: ${STORE_INFO.instagramHandle}\nService Regions: ${STORE_INFO.serviceRegions}`
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 py-3 px-5 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      {downloadedFile === doc.filename ? (
                        <>
                          <FileCheck className="w-4 h-4" />
                          <span>Downloaded</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>Download Guide</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="font-body-md text-[13px] text-on-surface-variant">
                  Visit our showroom or call {STORE_INFO.phoneRaw} for on-site room measurements.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToContact();
                  }}
                  className="font-label-caps text-[11px] uppercase tracking-[0.18em] text-secondary hover:text-primary border-b border-secondary pb-0.5 cursor-pointer"
                >
                  Book Site Visit
                </button>
              </div>
            </div>
          )}

          {(mode.type === 'journal' ||
            mode.type === 'archive' ||
            mode.type === 'private-client-services' ||
            mode.type === 'legal-privacy') && (
            <div className="space-y-6">
              <h3 className="font-headline-md text-[28px] text-on-surface">
                {mode.type === 'journal' && 'Handcrafted in India: From Timber Frame to Final Stitch'}
                {mode.type === 'archive' && 'Completed Homes Across Guntur, Vijayawada, Tenali & Hyderabad'}
                {mode.type === 'private-client-services' && 'Exclusive Regional Delivery & Installation'}
                {mode.type === 'legal-privacy' && 'Structural Warranty & Client Discretion'}
              </h3>
              <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed">
                {mode.type === 'journal' &&
                  'Every RK SOFA piece is proudly Made in India at our Guntur workshop. We build solid seasoned hardwood frames, high-resilience pocket cushioning, motorized home theatre recliners, and custom bar stools tailored to each client’s exact room layout and colour palette.'}
                {mode.type === 'archive' &&
                  `From complete home furniture projects in Guntur—spanning living room power recliners, 4-seat home theatres with theatre beds, and velvet bar rooms—to custom L-shape sectionals in Vijayawada, Tenali, and Hyderabad, explore our latest builds on Instagram at ${STORE_INFO.instagramHandle}.`}
                {mode.type === 'private-client-services' &&
                  `We operate exclusively across Guntur, Vijayawada, Tenali and surrounding areas, and up to Hyderabad. Visit us at ${STORE_INFO.storeAddress} or call ${STORE_INFO.phoneRaw} to schedule a home measurement visit.`}
                {mode.type === 'legal-privacy' &&
                  'All custom frames carry dedicated structural workmanship support. Floor plans, site photos, and contact numbers shared with RK SOFA Guntur are used strictly to execute your furniture order and delivery.'}
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToContact();
                  }}
                  className="px-6 py-3 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Contact Guntur Showroom
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
