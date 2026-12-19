import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ArtistsSection } from './components/ArtistsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import {
  TATTOO_SERVICES,
  type GalleryCategory,
  type GalleryItem,
} from './data/studioData';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All Tattoos');
  const [preselectedService, setPreselectedService] = useState<string>(
    TATTOO_SERVICES[0].title
  );
  const [preselectedIdea, setPreselectedIdea] = useState<string>('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookClick = useCallback(() => {
    scrollToSection('booking');
  }, [scrollToSection]);

  const handleBookService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  const handleExploreCategory = useCallback(
    (category: GalleryCategory) => {
      setSelectedCategory(category);
      scrollToSection('gallery');
    },
    [scrollToSection]
  );

  const handleInquirePiece = useCallback(
    (item: GalleryItem) => {
      const matchedService = TATTOO_SERVICES.find(
        (svc) => svc.categoryFilter === item.category
      );
      if (matchedService) {
        setPreselectedService(matchedService.title);
      }
      setPreselectedIdea(
        `I am inspired by "${item.title}" (${item.category} · ${item.placement}) from the gallery and would like to discuss a custom piece in a similar direction.`
      );
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-hidden">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onBookClick={handleBookClick} />

      <main>
        <Hero onBookClick={handleBookClick} />
        <AboutSection />
        <ServicesSection
          onBookService={handleBookService}
          onExploreCategory={handleExploreCategory}
        />
        <GallerySection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onInquirePiece={handleInquirePiece}
        />
        <ArtistsSection onBookWithDiscipline={handleBookService} />
        <WhyChooseSection />
        <BookingSection
          preselectedService={preselectedService}
          preselectedIdea={preselectedIdea}
        />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
