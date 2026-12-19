import { Brush, Compass, Feather, UserCheck } from 'lucide-react';
import { WHY_CHOOSE_BENEFITS } from '../data/studioData';

const ICONS = [Brush, Compass, Feather, UserCheck];

export function WhyChooseSection() {
  return (
    <section className="bg-white text-[#111111] py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
            The Studio Ethos
          </p>
          <h2 className="text-[#111111] text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.15] text-balance">
            Why Choose SAI TATOO?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_BENEFITS.map((benefit, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={benefit.id}
                className="rounded-3xl bg-[#F7F5F0] p-7 flex flex-col transition-colors duration-300 hover:bg-[#EFEBE2]"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <Icon
                      className="w-5 h-5 text-[#9E7A38]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-xs font-bold tabular-nums tracking-[0.12em] text-[#7D776D]">
                    {benefit.index}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#111111] leading-snug">
                  {benefit.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#59554D]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
