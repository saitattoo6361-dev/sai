import { ArrowUpRight } from 'lucide-react';
import { ARTIST_DISCIPLINES } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ArtistsSectionProps {
  onBookWithDiscipline: (serviceTitle: string) => void;
}

export function ArtistsSection({ onBookWithDiscipline }: ArtistsSectionProps) {
  return (
    <section
      id="artists"
      className="bg-[#F7F6F3] text-[#111111] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
              The Creative Collective
            </p>
            <h2 className="text-[#111111] text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.15] text-balance">
              Our Artists &amp; Chairs
            </h2>
          </div>
          <p className="text-sm text-[#59554D] max-w-md leading-relaxed">
            Dedicated artistry desks aligned by technique—matching your concept with focused craft
            across realism, monochrome sleeves, and bespoke custom work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
          {ARTIST_DISCIPLINES.map((artist) => (
            <article
              key={artist.id}
              className="group flex flex-col transition-transform duration-300 hover:-translate-y-1"
            >
              <SafeImage
                src={artist.image}
                alt={artist.alt}
                objectPosition={artist.objectPosition}
                scale={artist.scale}
                filter={artist.filter}
                cutoutSize={18}
                containerClassName="w-full aspect-[4/5]"
                className="group-hover:scale-[1.04]"
                fallbackTitle={artist.name}
              />

              <div className="pt-6 px-1 flex flex-col flex-1">
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#9E7A38]">
                  {artist.role}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#111111] mt-1.5">
                  {artist.name}
                </h3>
                <p className="text-xs tracking-[0.04em] text-[#59554D] mt-1">
                  {artist.specialty}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4640] flex-1">
                  {artist.bio}
                </p>

                <button
                  type="button"
                  onClick={() => onBookWithDiscipline(artist.recommendedService)}
                  className="mt-6 btn-secondary px-5 py-2.5 text-[11px] w-fit whitespace-nowrap"
                >
                  <span>Consult This Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
