import { BrandLogo } from './BrandLogo';
import { STUDIO_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#F7F6F3] text-[#111111]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="flex flex-col items-center text-center">
          <BrandLogo variant="hero" />

          <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.06em] uppercase text-[#111111] mt-3">
            {STUDIO_INFO.studioTitle}
          </h2>

          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#59554D] mt-2">
            {STUDIO_INFO.founder} · {STUDIO_INFO.businessType}
          </p>

          <p className="text-sm sm:text-base tracking-[0.04em] text-[#9E7A38] font-semibold mt-3">
            &ldquo;{STUDIO_INFO.tagline}&rdquo;
          </p>

          <a
            href={STUDIO_INFO.phoneHref}
            className="mt-3 text-sm font-semibold tracking-[0.14em] text-[#4A4640] hover:text-[#9E7A38] transition-colors tabular-nums"
          >
            {STUDIO_INFO.phoneDisplay}
          </a>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium tracking-[0.14em] uppercase text-[#4A4640]"
          >
            <a href="#home" className="hover:text-[#111111] transition-colors">
              Home
            </a>
            <span aria-hidden="true" className="text-black/25">
              |
            </span>
            <a href="#about" className="hover:text-[#111111] transition-colors">
              About
            </a>
            <span aria-hidden="true" className="text-black/25">
              |
            </span>
            <a href="#services" className="hover:text-[#111111] transition-colors">
              Services
            </a>
            <span aria-hidden="true" className="text-black/25">
              |
            </span>
            <a href="#gallery" className="hover:text-[#111111] transition-colors">
              Gallery
            </a>
            <span aria-hidden="true" className="text-black/25">
              |
            </span>
            <a href="#contact" className="hover:text-[#111111] transition-colors">
              Contact
            </a>
          </nav>

          {/* Social Links */}
          <div className="mt-6 flex items-center justify-center gap-x-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7A38]">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-black/25">
              |
            </span>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#59554D]">
          <p>Copyright © 2026 SAI TATOO. All Rights Reserved.</p>
          <p>{STUDIO_INFO.area}</p>
        </div>
      </div>
    </footer>
  );
}
