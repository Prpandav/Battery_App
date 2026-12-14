import { useEffect, useRef, useState } from 'react';
import { BatteryCharging, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

/**
 * Multi-angle product photo showcase with Amazon/Flipkart-style thumbnail rail,
 * mobile touch swipe navigation, and fullscreen zoom lightbox.
 */
export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = images.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const hasMultiple = total > 1;

  // Reset active slide when switching to a different product
  useEffect(() => {
    setActiveIndex(0);
    setIsLightboxOpen(false);
  }, [images[0], productName]);

  // Keyboard navigation and scroll lock inside lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, total]);

  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      setActiveIndex((prev) => (prev + 1) % total);
    } else {
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Desktop Vertical Thumbnail Rail (Amazon/Flipkart style) */}
        {hasMultiple && (
          <div className="hidden sm:flex flex-col gap-2 w-[68px] shrink-0 max-h-[380px] overflow-y-auto pr-0.5">
            {images.map((url, idx) => (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                className={`w-16 h-16 shrink-0 rounded-xl bg-white border-2 overflow-hidden p-1 transition-all duration-150 ${
                  safeIndex === idx
                    ? 'border-[#006d34] ring-2 ring-[#006d34]/20 shadow-sm'
                    : 'border-[#dce5d9] opacity-75 hover:opacity-100 hover:border-[#6c7b6c]'
                }`}
              >
                <img
                  src={url}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        )}

        {/* Main Studio Image Stage */}
        <div
          className="relative flex-1 bg-white rounded-2xl border border-[#dce5d9] shadow-sm overflow-hidden group select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="aspect-[4/3] sm:aspect-square max-h-[300px] sm:max-h-[400px] w-full flex items-center justify-center bg-gradient-to-br from-white via-[#f9fdf7] to-[#eef7eb]">
            {total > 0 ? (
              <img
                src={images[safeIndex]}
                alt={`${productName} — view ${safeIndex + 1}`}
                onClick={() => setIsLightboxOpen(true)}
                className="w-full h-full object-contain p-4 sm:p-6 cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center px-6 py-8">
                <div className="w-16 h-16 rounded-2xl bg-[#e7f1e4] border border-[#dce5d9] flex items-center justify-center mb-3">
                  <BatteryCharging className="w-8 h-8 text-[#006d34]" />
                </div>
                <p className="text-sm font-semibold text-[#151e16]">{productName}</p>
                <p className="text-xs text-[#6c7b6c] mt-1">High-density LiFePO₄ battery pack</p>
              </div>
            )}
          </div>

          {/* Image Counter Pill (bottom-left) */}
          {hasMultiple && (
            <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#151e16]/75 text-white text-[11px] font-mono backdrop-blur-sm">
              {safeIndex + 1} / {total}
            </span>
          )}

          {/* Expand / Zoom Trigger (top-right) */}
          {total > 0 && (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Zoom product image"
              className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 border border-[#dce5d9] text-[#3c4a3d] hover:text-[#006d34] hover:border-[#006d34] shadow-sm transition-all"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          {/* Prev / Next Navigation Buttons */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-[#dce5d9] shadow-sm flex items-center justify-center text-[#151e16] hover:bg-[#f3fcef] hover:border-[#006d34] transition-all sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-[#dce5d9] shadow-sm flex items-center justify-center text-[#151e16] hover:bg-[#f3fcef] hover:border-[#006d34] transition-all sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Horizontal Thumbnail Strip */}
        {hasMultiple && (
          <div className="flex sm:hidden gap-2 overflow-x-auto pb-1">
            {images.map((url, idx) => (
              <button
                key={`mobile-${url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                className={`w-14 h-14 shrink-0 rounded-xl bg-white border-2 overflow-hidden p-1 transition-all ${
                  safeIndex === idx
                    ? 'border-[#006d34] ring-2 ring-[#006d34]/20'
                    : 'border-[#dce5d9] opacity-75'
                }`}
              >
                <img
                  src={url}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {isLightboxOpen && total > 0 && (
        <div
          className="fixed inset-0 z-[70] bg-[#0b120c]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} photo viewer`}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-white max-w-5xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 pr-4">
              <p className="text-sm sm:text-base font-semibold truncate">{productName}</p>
              {hasMultiple && (
                <p className="text-xs font-mono text-[#bbcbba]">
                  Image {safeIndex + 1} of {total}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close zoom viewer"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 max-w-5xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={images[safeIndex]}
              alt={`${productName} zoomed view ${safeIndex + 1}`}
              className="max-h-[72vh] max-w-full object-contain rounded-xl bg-white/95 p-2 sm:p-4 shadow-2xl"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151e16] hover:bg-white shadow-lg flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151e16] hover:bg-white shadow-lg flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Thumbnail Bar */}
          {hasMultiple ? (
            <div
              className="flex items-center justify-center gap-2 overflow-x-auto pb-1 max-w-5xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((url, idx) => (
                <button
                  key={`lightbox-${url}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-14 h-14 shrink-0 rounded-lg bg-white border-2 overflow-hidden p-1 transition-all ${
                    safeIndex === idx
                      ? 'border-[#00d26a] scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          ) : (
            <div className="h-2" />
          )}
        </div>
      )}
    </>
  );
}
