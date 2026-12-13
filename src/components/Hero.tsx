import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Scissors } from 'lucide-react';
import { SHOP_INFO, buildWhatsAppBookingUrl } from '../data/salonData';
import WhatsAppIcon from './WhatsAppIcon';

interface HeroProps {
  onBookClick: () => void;
}

const MARQUEE_ITEMS = [
  'Classic Scissor Haircuts',
  'Signature Skin Fades',
  'Hot Towel Shaves',
  'Hydra-Glow Facials',
  'LED Light Therapy',
  'Occasion Grooming',
  'Expo Plaza Mall · Greater Noida',
];

export default function Hero({ onBookClick }: HeroProps) {
  const [mainError, setMainError] = useState(false);
  const [signError, setSignError] = useState(false);
  const [skinError, setSkinError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0B14]"
    >
      {/* Multi-hue dark studio atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-8%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,107,53,0.20)_0%,rgba(232,67,147,0.10)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18)_0%,rgba(34,211,238,0.08)_50%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic statement & dual booking CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="vivid-gradient h-0.5 w-8 rounded-full" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-wide text-[#FF8A5B]">
                  {SHOP_INFO.hoursShort} · Greater Noida
                </p>
              </div>

              <h1 className="font-display mt-6 text-[clamp(2.4rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#F8F7FC] [text-wrap:balance]">
                Sharp lines, bold style,{' '}
                <span className="vivid-text-gradient italic font-medium">
                  vibrant grooming.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B7B5CC] sm:text-lg">
                Welcome to Cut Zone Unisex Salon by {SHOP_INFO.founder}. Experience precision
                haircuts, hot-towel razor rituals, and clinical skin care inside Expo Plaza Mall.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="vivid-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(232,67,147,0.32)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(255,107,53,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] whitespace-nowrap shrink-0"
                >
                  <span>Book Your Slot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#1FAF6B] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(31,175,107,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#19945A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF6B] whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xs font-semibold text-[#A78BFA]">Studio Location</p>
                <p className="mt-0.5 text-sm text-[#B7B5CC]">
                  {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}
                </p>
              </div>
              <a
                href="#services"
                className="text-sm font-semibold text-[#F8F7FC] underline decoration-[#FF6B35] underline-offset-8 transition-colors hover:text-[#FF8A5B] whitespace-nowrap shrink-0"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          {/* Right column: Staggered 3-photo studio collage with luminous borders */}
          <div className="lg:col-span-6">
            <div className="grid h-full min-h-[380px] grid-cols-12 grid-rows-6 gap-3 sm:min-h-[460px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative col-span-12 row-span-4 overflow-hidden rounded-xl border border-[#FF6B35]/35 bg-[#151526] shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:col-span-8 sm:row-span-6"
              >
                {!mainError ? (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.56_PM_d22149de.jpeg"
                    alt="Cut Zone Unisex Salon interior with black hydraulic styling chairs and illuminated arched mirrors"
                    referrerPolicy="no-referrer"
                    onError={() => setMainError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <Scissors className="h-9 w-9 text-[#FF6B35]" aria-hidden="true" />
                    <p className="font-display mt-3 text-lg text-[#F8F7FC]">Cut Zone Floor</p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14]/90 via-[#0B0B14]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#FF8A5B]">Grooming Floor</p>
                  <p className="mt-0.5 text-xs text-[#F8F7FC] sm:text-sm">
                    Walnut paneling & arched LED stations
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="relative col-span-6 row-span-2 overflow-hidden rounded-xl border border-[#E84393]/35 bg-[#151526] shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:col-span-4 sm:row-span-3"
              >
                {!signError ? (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.57_PM_d8520ade.jpeg"
                    alt="Cut Zone Unisex Salon illuminated wall signage inside the studio"
                    referrerPolicy="no-referrer"
                    onError={() => setSignError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-[#F472B6]">
                    Cut Zone
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14]/88 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-[#F8F7FC]">
                  Unisex Studio
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative col-span-6 row-span-2 overflow-hidden rounded-xl border border-[#8B5CF6]/40 bg-[#151526] shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:col-span-4 sm:row-span-3"
              >
                {!skinError ? (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.58_PM_55edc0ae.jpeg"
                    alt="Cut Zone clinical hydro-dermabrasion and LED light therapy facial suite"
                    referrerPolicy="no-referrer"
                    onError={() => setSkinError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-[#A78BFA]">
                    Skin Suite
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14]/88 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-[#F8F7FC]">
                  Hydra & LED Care
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio strip with vibrant multi-hue top rules */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4"
        >
          <div className="border-t-2 border-[#FF6B35] pt-3">
            <p className="font-display text-2xl font-semibold text-[#F8F7FC] tabular-nums">
              14+ Yrs
            </p>
            <p className="mt-1 text-sm text-[#B7B5CC]">Master Styling Craft</p>
          </div>
          <div className="border-t-2 border-[#E84393] pt-3">
            <p className="font-display text-2xl font-semibold text-[#F8F7FC]">Unisex</p>
            <p className="mt-1 text-sm text-[#B7B5CC]">Hair, Beard & Skin Care</p>
          </div>
          <div className="border-t-2 border-[#8B5CF6] pt-3">
            <p className="font-display text-2xl font-semibold text-[#F8F7FC] tabular-nums">
              10:00 – 21:30
            </p>
            <p className="mt-1 text-sm text-[#B7B5CC]">Open 7 Days a Week</p>
          </div>
          <div className="border-t-2 border-[#22D3EE] pt-3">
            <p className="font-display text-2xl font-semibold text-[#F8F7FC] tabular-nums">
              D-105
            </p>
            <p className="mt-1 text-sm text-[#B7B5CC]">First Floor, Expo Plaza Mall</p>
          </div>
        </motion.div>
      </div>

      {/* Vibrant gradient marquee ribbon */}
      <div className="vivid-gradient overflow-hidden py-3.5 text-white">
        <div className="animate-marquee items-center gap-8 text-xs font-semibold tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-white/75">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
