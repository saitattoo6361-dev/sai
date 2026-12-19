import { ArrowDownRight } from 'lucide-react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/studioData';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="SAI TATOO Hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0A0A0A]"
    >
      {/* Full-screen user-uploaded studio showcase banner at 100% opacity */}
      <div className="absolute inset-0">
        <img
          src={STUDIO_MEDIA.heroBanner}
          alt="Sai Tattoo Studio showcase banner featuring rising phoenix, wolf, anime katana, and elder portrait tattoos"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-100 animate-slow-zoom"
        />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-24 relative z-10" aria-hidden="true" />

      {/* Primary Hero Content with crisp contrast over 100% opacity banner */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#E0C48D] mb-5 [text-shadow:0_2px_14px_rgba(0,0,0,0.92)]">
            Babusapalaya, Bengaluru · {STUDIO_INFO.businessType}
          </p>

          <h1 className="animate-fade-up-delay-1 font-hero font-bold text-white leading-[1.06] tracking-[-0.02em] text-[clamp(2.55rem,5.4vw,4.5rem)] [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_2px_8px_rgba(0,0,0,0.85)]">
            Your Skin.
            <br />
            Your Story.
            <br />
            <span className="text-[#E0C48D]">Our Art.</span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-sm sm:text-base leading-[1.85] text-[#FAF8F4] font-normal [text-shadow:0_2px_14px_rgba(0,0,0,0.95)]">
            Where creativity meets precision. Transform your ideas into timeless works of art with
            professional tattoo artistry by {STUDIO_INFO.founder}.
          </p>

          <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#gallery"
              className="btn-light px-8 py-4 text-[11px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0C48D]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onBookClick}
              className="btn-outline-light px-8 py-4 text-[11px] whitespace-nowrap shrink-0 bg-black/45 hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0C48D]"
            >
              Book an Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Clean borderless white bottom strip transitioning into white page theme */}
      <div className="relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#59554D]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#111111] font-bold tracking-[0.12em]">
              {STUDIO_INFO.studioTitle}
            </span>
            <span aria-hidden="true" className="text-[#9E7A38]">
              ·
            </span>
            <span>{STUDIO_INFO.area}</span>
          </div>
          <div className="flex items-center gap-x-3">
            <span>Portrait</span>
            <span aria-hidden="true">·</span>
            <span>Realism</span>
            <span aria-hidden="true">·</span>
            <span>Black &amp; Grey</span>
            <span aria-hidden="true">·</span>
            <span>Custom Sleeves</span>
          </div>
        </div>
      </div>
    </section>
  );
}
