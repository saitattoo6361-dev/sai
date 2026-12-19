import { useEffect, useState } from 'react';
import { ArrowRight, X, Check } from 'lucide-react';
import {
  TATTOO_SERVICES,
  type GalleryCategory,
  type ServiceItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onBookService: (serviceTitle: string) => void;
  onExploreCategory: (category: GalleryCategory) => void;
}

export function ServicesSection({
  onBookService,
  onExploreCategory,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section id="services" className="bg-[#F7F6F3] text-[#111111] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
              Signature Disciplines
            </p>
            <h2 className="text-[#111111] text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.15] text-balance">
              Our Tattoo Services
            </h2>
          </div>
          <p className="text-sm text-[#59554D] max-w-md leading-relaxed">
            Six specialised forms of permanent art, tailored individually to placement, skin tone,
            and personal meaning.
          </p>
        </div>

        {/* 6 Service Cards (border ONLY on images) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {TATTOO_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-transparent transition-transform duration-300 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setActiveService(service)}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7A38]"
                aria-label={`Explore ${service.title}`}
              >
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  objectPosition={service.objectPosition}
                  scale={service.scale}
                  filter={service.filter}
                  cutoutSize={16}
                  containerClassName="w-full aspect-square"
                  className="group-hover:scale-[1.05]"
                  fallbackTitle={service.title}
                />
              </button>

              <div className="pt-5 px-1 flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs tracking-[0.08em] text-[#59554D] mb-2">
                  <span className="tabular-nums text-[#9E7A38] font-bold">
                    {service.index}.
                  </span>
                  <span>{service.typicalSessions}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#111111] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#59554D] flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="btn-secondary px-5 py-2.5 text-[11px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7A38]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-[#F2EEE6] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 bg-[#F1EFEA] p-6 sm:p-8 flex items-center justify-center">
              <SafeImage
                src={activeService.image}
                alt={activeService.alt}
                objectPosition={activeService.objectPosition}
                scale={activeService.scale}
                filter={activeService.filter}
                cutoutSize={18}
                frameClassName="w-full max-w-xs"
                containerClassName="w-full aspect-[3/4]"
                loading="eager"
                fallbackTitle={activeService.title}
              />
            </div>

            <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7A38] tabular-nums">
                  Service {activeService.index} · {activeService.typicalSessions}
                </p>

                <h3
                  id="service-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] mt-2 leading-tight"
                >
                  {activeService.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A4640]">
                  {activeService.detailedDescription}
                </p>

                <div className="mt-6">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#59554D] mb-3 font-bold">
                    Artistic Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {activeService.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#2B2824]"
                      >
                        <Check
                          className="w-4 h-4 text-[#9E7A38] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs text-[#59554D] leading-relaxed">
                  <span className="text-[#111111] font-semibold">Recommended Placement:</span>{' '}
                  {activeService.placementIdeas}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    setActiveService(null);
                    onBookService(title);
                  }}
                  className="btn-primary px-7 py-3.5 text-xs whitespace-nowrap"
                >
                  Book This Service
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeService.categoryFilter;
                    setActiveService(null);
                    onExploreCategory(cat);
                  }}
                  className="btn-secondary px-7 py-3.5 text-xs whitespace-nowrap"
                >
                  View in Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
