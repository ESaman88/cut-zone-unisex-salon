import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/salonData';

interface ServicesMenuProps {
  selectedServiceId: string;
  onSelectService: (service: ServiceItem) => void;
}

const CATEGORIES: ServiceCategory[] = ['All', 'Haircuts', 'Beard & Shave', 'Skin & Packages'];

const CATEGORY_ACCENT: Record<Exclude<ServiceCategory, 'All'>, string> = {
  Haircuts: 'text-[#FF8A5B]',
  'Beard & Shave': 'text-[#FBBF24]',
  'Skin & Packages': 'text-[#C084FC]',
};

export default function ServicesMenu({ selectedServiceId, onSelectService }: ServicesMenuProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-white/10 bg-[#121220] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.10)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="vivid-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#F472B6]">
                Services & Pricing
              </p>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#F8F7FC] sm:text-4xl [text-wrap:balance]">
              Tailored grooming menu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7B5CC]">
              Every session begins with a personal consultation. Click any treatment to pre-select
              it in the booking engine below.
            </p>
          </div>

          {/* Animated gradient category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0B0B14] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                    isActive ? 'text-white' : 'text-[#B7B5CC] hover:text-[#F8F7FC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-category-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="vivid-gradient absolute inset-0 rounded-md"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Color-coded service grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredServices.map((service, index) => {
            const isSelected = selectedServiceId === service.id;
            const accentColor = CATEGORY_ACCENT[service.category];
            const isMarquee =
              activeCategory === 'All' &&
              (service.id === 'full-grooming' || service.id === 'hydra-led-facial');

            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                onClick={() => onSelectService(service)}
                className={`group relative flex w-full cursor-pointer flex-col justify-between rounded-xl border p-6 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                  isSelected
                    ? 'border-[#FF6B35] bg-gradient-to-br from-[#23192D] via-[#1B192E] to-[#171728] shadow-[0_14px_34px_rgba(255,107,53,0.18)]'
                    : isMarquee
                      ? 'border-[#8B5CF6]/45 bg-gradient-to-br from-[#1C1A32] to-[#171728] hover:border-[#E84393]'
                      : 'border-white/10 bg-[#171728] hover:border-[#FF6B35]/60 hover:bg-[#1C1C32]'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#B7B5CC] tabular-nums">
                        <span className={`font-semibold ${accentColor}`}>{service.number}.</span>{' '}
                        <span className={accentColor}>{service.category}</span> ·{' '}
                        {service.durationMin} min
                        {isMarquee && ' · Signature'}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl font-semibold text-[#F8F7FC] transition-colors group-hover:text-[#FF8A5B]">
                        {service.name}
                      </h3>
                    </div>

                    <span className="font-display shrink-0 text-2xl font-semibold text-[#22D3EE] tabular-nums">
                      ₹{service.priceInr}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#B7B5CC]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex w-full items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold">
                  <span className={isSelected ? 'text-[#FF8A5B]' : 'text-[#E4E2F2]'}>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Selected for booking
                      </span>
                    ) : (
                      'Select & Book Slot'
                    )}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#B7B5CC] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF8A5B]"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
