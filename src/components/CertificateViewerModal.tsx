import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { EDH_EASE } from './MotionPrimitives';

export interface ViewerPayload {
  title: string;
  subtitle: string;
  fileUrl: string;
  fileType: 'image' | 'pdf';
  altText?: string;
  pageImages?: Array<{
    url: string;
    label: string;
    alt: string;
  }>;
  meta: Array<{ label: string; value: string }>;
  description?: string;
  note?: string;
}

interface CertificateViewerModalProps {
  item: ViewerPayload | null;
  onClose: () => void;
}

/**
 * Accessible high-resolution viewer modal for original certificate images and PDFs.
 * Supports zoom controls for image certificates and inline preview + direct open/download for PDFs.
 */
export function CertificateViewerModal({ item, onClose }: CertificateViewerModalProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [item?.fileUrl]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const zoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.35).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#060C18]/80 backdrop-blur-sm p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: EDH_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] bg-white rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.45)] border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header bar */}
            <div className="px-4 sm:px-6 py-4 bg-[#101827] text-white flex items-start sm:items-center justify-between gap-4 shrink-0 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-[#C8A45D]">
                  {item.subtitle}
                </p>
                <h3 className="font-[var(--font-display)] text-base sm:text-lg font-bold text-white leading-snug truncate">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {(item.fileType === 'image' || (item.pageImages && item.pageImages.length > 0)) && (
                  <div className="hidden sm:inline-flex items-center gap-1 bg-white/10 rounded-lg p-1 border border-white/15">
                    <button
                      type="button"
                      onClick={zoomOut}
                      disabled={zoom <= 1}
                      aria-label="Zoom out"
                      className="p-1.5 rounded-md hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-semibold tabular-nums px-1.5 min-w-[44px] text-center">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={zoomIn}
                      disabled={zoom >= 2.5}
                      aria-label="Zoom in"
                      className="p-1.5 rounded-md hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {zoom > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoom(1)}
                        aria-label="Reset zoom"
                        className="p-1.5 rounded-md hover:bg-white/10 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}

                <a
                  href={item.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-[#2457A7] rounded-lg border border-white/15 transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {item.fileType === 'pdf' ? 'Open PDF' : 'Open Original'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Viewer body */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
              {/* Document canvas */}
              <div className="lg:col-span-8 bg-[#EEF2F7] flex flex-col min-h-[340px] sm:min-h-[460px] lg:min-h-0 lg:overflow-auto border-b lg:border-b-0 lg:border-r border-slate-200">
                {item.pageImages && item.pageImages.length > 0 ? (
                  <div className="flex-1 overflow-auto p-3 sm:p-6">
                    <div
                      className="mx-auto space-y-5 transition-transform duration-200 origin-top"
                      style={{
                        width: zoom === 1 ? '100%' : `${zoom * 100}%`,
                        maxWidth: zoom === 1 ? '820px' : 'none',
                      }}
                    >
                      {item.pageImages.map((page) => (
                        <figure key={page.url} className="space-y-1.5">
                          <figcaption className="text-[11px] font-semibold tracking-wide text-slate-600 uppercase">
                            {page.label}
                          </figcaption>
                          <img
                            src={page.url}
                            alt={page.alt}
                            className="w-full h-auto rounded-lg shadow-[0_12px_36px_rgba(16,24,39,0.16)] bg-white border border-slate-200"
                          />
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : item.fileType === 'image' ? (
                  <div className="flex-1 overflow-auto p-3 sm:p-6 flex items-center justify-center">
                    <div
                      className="transition-transform duration-200 origin-center"
                      style={{
                        width: zoom === 1 ? '100%' : `${zoom * 100}%`,
                        maxWidth: zoom === 1 ? '920px' : 'none',
                      }}
                    >
                      <img
                        src={item.fileUrl}
                        alt={item.altText ?? item.title}
                        className="w-full h-auto rounded-lg shadow-[0_12px_36px_rgba(16,24,39,0.16)] bg-white"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col min-h-[420px] sm:min-h-[540px]">
                    <iframe
                      title={item.title}
                      src={`${item.fileUrl}#view=FitH`}
                      className="w-full flex-1 min-h-[420px] sm:min-h-[540px] bg-white"
                    />
                    <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span>On mobile browsers, tap Open PDF or Download for crisp zooming.</span>
                      <a
                        href={item.fileUrl}
                        download
                        className="inline-flex items-center gap-1.5 font-semibold text-[#2457A7] hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                )}

                {/* Mobile image zoom controls */}
                {(item.fileType === 'image' || (item.pageImages && item.pageImages.length > 0)) && (
                  <div className="sm:hidden px-4 py-2.5 bg-white border-t border-slate-200 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={zoomOut}
                      disabled={zoom <= 1}
                      aria-label="Zoom out"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                      Out
                    </button>
                    <span className="text-xs font-semibold tabular-nums text-[#101827]">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={zoomIn}
                      disabled={zoom >= 2.5}
                      aria-label="Zoom in"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      In
                    </button>
                  </div>
                )}
              </div>

              {/* Verified details sidebar */}
              <div className="lg:col-span-4 p-5 sm:p-6 bg-white lg:overflow-y-auto space-y-5">
                {item.description && (
                  <div>
                    <p className="text-[11px] font-semibold tracking-wide text-[#2457A7] mb-1.5">
                      Document Summary
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )}

                <div className="divide-y divide-slate-100 border-y border-slate-200">
                  {item.meta.map((entry) => (
                    <div key={entry.label} className="py-3">
                      <p className="text-[11px] font-semibold text-slate-500">
                        {entry.label}
                      </p>
                      <p className="text-sm font-medium text-[#101827] mt-0.5 break-words">
                        {entry.value}
                      </p>
                    </div>
                  ))}
                </div>

                {item.note && (
                  <p className="text-xs text-slate-600 leading-relaxed bg-[#F3F6FA] border border-slate-200 rounded-xl p-3.5">
                    {item.note}
                  </p>
                )}

                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    {item.fileType === 'pdf' ? 'Open Original PDF' : 'Open Full-Size Image'}
                  </a>
                  <a
                    href={item.fileUrl}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#101827] bg-white border border-slate-300 hover:border-[#101827] rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Original Document
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
