import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  PORTFOLIO_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  selectedCategory: GalleryCategory;
  onSelectCategory: (category: GalleryCategory) => void;
  onInquirePiece: (item: GalleryItem) => void;
}

export function GallerySection({
  selectedCategory,
  onSelectCategory,
  onInquirePiece,
}: GallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<'rtl' | 'ltr'>('rtl');
  const [gridAnimKey, setGridAnimKey] = useState(0);

  const filteredItems =
    selectedCategory === 'All Tattoos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const featuredStripItems = PORTFOLIO_ITEMS;

  const goPrev = useCallback(() => {
    setSlideDirection('ltr');
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setSlideDirection('rtl');
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  // Trigger right-to-left entrance when switching filter category
  useEffect(() => {
    setLightboxIndex(null);
    setGridAnimKey((k) => k + 1);
  }, [selectedCategory]);

  const openFromSlider = (item: GalleryItem) => {
    onSelectCategory('All Tattoos');
    const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
    setSlideDirection('rtl');
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section id="gallery" className="bg-white text-[#111111] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + Total Count */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
              Curated Portfolio Showcase
            </p>
            <h2 className="text-[#111111] text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.15] text-balance">
              Selected Tattoo Works
            </h2>
          </div>

          <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#59554D] tabular-nums">
            Showing {filteredItems.length} of {PORTFOLIO_ITEMS.length} works
          </p>
        </div>
      </div>

      {/* Continuous Right-to-Left Animated Tattoo Slide Showcase (borders ONLY on images) */}
      <div
        className="gallery-slider-track w-full overflow-hidden mb-14 py-8 bg-[#F7F6F3]"
        aria-label="Continuous sliding tattoo gallery showcase"
      >
        <div className="flex w-max animate-gallery-rtl gap-7 px-3">
          {[...featuredStripItems, ...featuredStripItems].map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => openFromSlider(item)}
              aria-label={`Open ${item.title} in gallery viewer`}
              className="group relative w-52 sm:w-60 shrink-0 text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7A38]"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                objectPosition={item.objectPosition}
                scale={item.scale}
                filter={item.filter}
                cutoutSize={14}
                containerClassName="w-full aspect-[3/4]"
                className="group-hover:scale-[1.06]"
                fallbackTitle={item.title}
              />
              <div className="pt-3 px-1.5 pb-1">
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9E7A38]">
                  {item.category}
                </p>
                <p className="font-display text-base font-semibold tracking-[0.02em] text-[#111111] truncate mt-0.5">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter tattoo gallery by style"
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All Tattoos'
                ? PORTFOLIO_ITEMS.length
                : PORTFOLIO_ITEMS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.04em] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-md'
                    : 'bg-[#F2EEE6] text-[#4A4640] hover:bg-[#E7E0D3] hover:text-[#111111]'
                } focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7A38]`}
              >
                {category}{' '}
                <span
                  className={`ml-1 tabular-nums ${
                    isActive ? 'text-white/75' : 'text-[#7D776D]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry Portfolio Grid with curved cutout border frames and RTL slide-in animation */}
        <div
          key={gridAnimKey}
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSlideDirection('rtl');
                setLightboxIndex(idx);
              }}
              aria-label={`View ${item.title} in lightbox`}
              style={{ animationDelay: `${Math.min(idx * 45, 360)}ms` }}
              className="animate-slide-rtl group relative block w-full break-inside-avoid text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A38]"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                objectPosition={item.objectPosition}
                scale={item.scale}
                filter={item.filter}
                cutoutSize={16}
                containerClassName={`w-full ${item.aspectClass}`}
                className="group-hover:scale-[1.04]"
                fallbackTitle={item.title}
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-8 h-8 flex items-center justify-center bg-white/90 text-[#111111] rounded-full">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] tracking-[0.12em] uppercase text-[#E0C48D]">
                        {item.category} · {item.placement}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-semibold tracking-[0.04em] text-white leading-snug mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                }
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Right-to-Left / Left-to-Right Slide Animation */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-white/98 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7A38] tabular-nums">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')} · {activeItem.category}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="btn-secondary px-4 py-2 text-[11px]"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Media + Info */}
          <div
            className="flex-1 min-h-0 flex items-center justify-center py-6 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous artwork"
              className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full mr-6 shrink-0 bg-[#F2EEE6] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              key={activeItem.id}
              className={`w-full max-w-4xl max-h-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                slideDirection === 'rtl' ? 'animate-slide-rtl' : 'animate-slide-ltr'
              }`}
            >
              <div className="lg:col-span-6 flex items-center justify-center">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  objectPosition={activeItem.objectPosition}
                  scale={activeItem.scale}
                  filter={activeItem.filter}
                  cutoutSize={22}
                  loading="eager"
                  frameClassName="w-full max-w-sm"
                  containerClassName={`w-full ${activeItem.aspectClass} max-h-[60vh]`}
                  fallbackTitle={activeItem.title}
                />
              </div>

              <div className="lg:col-span-6 text-left space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7A38]">
                    {activeItem.technique}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.05em] text-[#111111] mt-2 leading-tight">
                    {activeItem.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#4A4640]">
                  {activeItem.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#59554D]">
                  <span>
                    <strong className="text-[#111111] font-semibold">Placement:</strong>{' '}
                    {activeItem.placement}
                  </span>
                  <span>
                    <strong className="text-[#111111] font-semibold">Session:</strong>{' '}
                    {activeItem.sessions}
                  </span>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeItem;
                      setLightboxIndex(null);
                      onInquirePiece(chosen);
                    }}
                    className="btn-primary px-7 py-3.5 text-xs"
                  >
                    Inquire Similar Piece
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next artwork"
              className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full ml-6 shrink-0 bg-[#F2EEE6] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Prev/Next controls */}
          <div
            className="sm:hidden flex items-center justify-between pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              className="btn-secondary px-5 py-2.5 text-[11px]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="btn-secondary px-5 py-2.5 text-[11px]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
