import { STUDIO_INFO, STUDIO_MEDIA } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { BrandLogo } from './BrandLogo';

const STUDIO_PROFILE = [
  { label: 'Founder & Artist', value: STUDIO_INFO.founder },
  { label: 'Studio Name', value: STUDIO_INFO.studioTitle },
  { label: 'Experience', value: STUDIO_INFO.experience },
  { label: 'Business Type', value: STUDIO_INFO.businessType },
  { label: 'Speciality', value: STUDIO_INFO.specialty },
];

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'All Types of Tattoo',
    description:
      'Portrait, realism, black & grey, color, sleeves, fine-line, script, and bespoke custom designs crafted around your vision.',
  },
  {
    index: '02',
    title: 'Custom Designs',
    description:
      'Thoughtfully composed concepts shaped around your personal story, placement, and style—never generic templates.',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'Patient, unhurried needlework focused on crisp edges, smooth tonal transitions, and lasting clarity.',
  },
];

const MARQUEE_ITEMS = [
  'Praveen Kumar',
  'Sai Tattoo Studio',
  'Tattoo Studio & Textile',
  'All Types of Tattoo',
  '2 Years Experience',
  'Babusapalaya, Bengaluru',
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white text-[#111111]">
      {/* Centered Editorial Intro Banner */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 lg:pt-32 pb-16">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <BrandLogo variant="crest" />
          <p className="mt-5 text-xs font-bold tracking-[0.2em] uppercase text-[#9E7A38]">
            About {STUDIO_INFO.studioTitle}
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.15] text-[#111111] text-balance">
            More Than Ink. <span className="text-[#9E7A38]">It&apos;s an Identity.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-[15px] leading-[1.85] text-[#4A4640]">
            Welcome to <strong>{STUDIO_INFO.studioTitle}</strong>, founded by{' '}
            <strong>{STUDIO_INFO.founder}</strong> with <strong>{STUDIO_INFO.experience}</strong> of
            creative experience. As a <strong>{STUDIO_INFO.businessType}</strong> studio in
            Babusapalaya, Bengaluru, we craft <strong>{STUDIO_INFO.specialty}</strong>—from
            lifelike portraits and bold full sleeves to clean custom lettering and fine-line work.
          </p>
        </div>

        {/* Borderless Horizontal Studio Profile Band */}
        <div className="mt-12 rounded-3xl bg-[#F7F5F0] px-6 sm:px-10 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {STUDIO_PROFILE.map((item) => (
            <div key={item.label} className="flex flex-col items-center justify-center">
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#9E7A38]">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm sm:text-[15px] font-bold text-[#111111] leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width 3-Image Gallery Strip (Borders ONLY on Images) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="sm:col-span-4">
            <SafeImage
              src={STUDIO_MEDIA.storefront}
              alt="Sai Tattoo Studio storefront in Babusapalaya, Bengaluru"
              cutoutSize={16}
              containerClassName="w-full aspect-[4/5]"
              objectPosition="50% 45%"
              className="hover:scale-[1.04]"
              fallbackTitle="Sai Tattoo Studio"
            />
          </div>
          <div className="sm:col-span-4">
            <SafeImage
              src={STUDIO_MEDIA.elderPortrait}
              alt="Detailed heritage elder portrait tattoo crafted at Sai Tattoo Studio"
              cutoutSize={18}
              containerClassName="w-full aspect-[3/4]"
              objectPosition="50% 34%"
              className="hover:scale-[1.04]"
              fallbackTitle="Portrait Realism"
            />
          </div>
          <div className="sm:col-span-4">
            <SafeImage
              src={STUDIO_MEDIA.motherPortrait}
              alt="Personalised chest portrait tattoo crafted at Sai Tattoo Studio"
              cutoutSize={16}
              containerClassName="w-full aspect-[4/5]"
              objectPosition="50% 48%"
              className="hover:scale-[1.04]"
              fallbackTitle="Portrait Tribute"
            />
          </div>
        </div>

        {/* Clean Borderless 3-Column Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {HIGHLIGHTS.map((item) => (
            <div key={item.index} className="text-left">
              <span className="text-xs font-bold tracking-[0.16em] text-[#9E7A38] tabular-nums">
                {item.index}
              </span>
              <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#111111] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#59554D]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Borderless subtle marquee band */}
      <div className="bg-[#F7F6F3] overflow-hidden py-4 select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (phrase, idx) => (
              <div key={idx} className="flex items-center shrink-0">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#3F3C36] px-8">
                  {phrase}
                </span>
                <span className="text-[#9E7A38] text-xs">✦</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
