import { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SHOP_INFO, buildWhatsAppBookingUrl } from '../data/salonData';
import WhatsAppIcon from './WhatsAppIcon';

const HOURS_SCHEDULE = [
  { days: 'Monday – Friday', hours: '10:00 AM – 9:30 PM' },
  { days: 'Saturday', hours: '09:30 AM – 10:00 PM' },
  { days: 'Sunday', hours: '10:00 AM – 9:30 PM' },
];

const LANDMARK_PINS = [
  {
    id: 'cut-zone',
    label: 'Cut Zone · D-105',
    detail: 'First Floor, Shop No. D-105 — Main Grooming Studio & Facial Suite',
    x: 56,
    y: 44,
  },
  {
    id: 'looks-neo',
    label: 'Looks Neo',
    detail: 'Landmark Reference — Cut Zone sits directly behind Looks Neo on the First Floor',
    x: 34,
    y: 54,
  },
  {
    id: 'mall-entry',
    label: 'Expo Plaza Entry',
    detail: 'Main Mall Concourse Entrance & Escalator Access to First Floor',
    x: 24,
    y: 78,
  },
];

export default function LocationFooter() {
  const [copied, setCopied] = useState(false);
  const [activePinId, setActivePinId] = useState<string>('cut-zone');

  const fullAddress = `${SHOP_INFO.addressLine1}, ${SHOP_INFO.addressLine2}, ${SHOP_INFO.city}`;
  const activePin = LANDMARK_PINS.find((p) => p.id === activePinId) ?? LANDMARK_PINS[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="location" className="bg-[#090910] text-[#F8F7FC]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Shop Info Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="vivid-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
                Visit the Studio
              </p>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#F8F7FC] sm:text-4xl">
              {SHOP_INFO.fullTitle}
            </h2>

            <div className="mt-8 space-y-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F8F7FC]">{SHOP_INFO.addressLine1}</p>
                  <p className="text-[#B7B5CC]">{SHOP_INFO.addressLine2}</p>
                  <p className="text-[#B7B5CC]">{SHOP_INFO.city}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-[#151526] px-3 py-1.5 text-xs font-medium text-[#F8F7FC] transition-colors hover:border-[#FF6B35]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>

                    <a
                      href={SHOP_INFO.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#22D3EE] underline underline-offset-4 hover:text-[#67E8F9]"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  {SHOP_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="block font-medium text-[#F8F7FC] transition-colors hover:text-[#FF8A5B]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                <a
                  href={`mailto:${SHOP_INFO.email}`}
                  className="font-medium text-[#F8F7FC] transition-colors hover:text-[#A78BFA]"
                >
                  {SHOP_INFO.email}
                </a>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1FAF6B] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(31,175,107,0.28)] transition-colors hover:bg-[#19945A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat & Book on WhatsApp</span>
              </a>
            </div>

            {/* Opening Hours */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-wide text-[#FBBF24]">
                Opening Hours
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                {HOURS_SCHEDULE.map((row) => (
                  <div key={row.days} className="flex items-center justify-between gap-4">
                    <dt className="text-[#B7B5CC]">{row.days}</dt>
                    <dd className="font-medium text-[#F8F7FC] tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Interactive Architectural Map Placeholder */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#151526]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
                <p className="text-xs font-medium text-[#E4E2F2]">
                  Expo Plaza Mall · First Floor Locator
                </p>
                <p className="text-xs text-[#9F9CB8]">Click a marker for directions</p>
              </div>

              <div className="relative min-h-[300px] flex-1 bg-[#0D0D18]">
                <svg
                  viewBox="0 0 600 320"
                  role="img"
                  aria-label="Map of Expo Plaza Mall First Floor showing Cut Zone behind Looks Neo"
                  className="h-full w-full"
                >
                  <defs>
                    <pattern id="grid-vivid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path
                        d="M 30 0 L 0 0 0 30"
                        fill="none"
                        stroke="rgba(167,139,250,0.08)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="320" fill="url(#grid-vivid)" />

                  <path
                    d="M 0 265 L 600 265"
                    stroke="rgba(34,211,238,0.18)"
                    strokeWidth="14"
                    fill="none"
                  />
                  <path
                    d="M 90 0 L 90 320"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="10"
                    fill="none"
                  />

                  <rect
                    x="130"
                    y="45"
                    width="390"
                    height="190"
                    rx="8"
                    fill="#17172A"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M 150 185 L 260 185 L 260 135 L 365 135"
                    stroke="#22D3EE"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                    opacity="0.85"
                  />

                  <rect
                    x="160"
                    y="125"
                    width="95"
                    height="65"
                    rx="4"
                    fill="#21213A"
                    stroke="rgba(255,255,255,0.14)"
                  />
                  <rect
                    x="285"
                    y="92"
                    width="125"
                    height="78"
                    rx="4"
                    fill="#281B35"
                    stroke="#FF6B35"
                    strokeWidth="1.5"
                  />
                  <text
                    x="145"
                    y="290"
                    fill="#9F9CB8"
                    fontSize="11"
                    fontFamily="DM Sans, sans-serif"
                  >
                    Expo Plaza Approach Road, Greater Noida
                  </text>
                </svg>

                {LANDMARK_PINS.map((pin) => {
                  const isActive = pin.id === activePinId;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setActivePinId(pin.id)}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                        isActive
                          ? 'vivid-gradient z-10 border-transparent text-white shadow-lg'
                          : 'border-white/20 bg-[#17172A]/95 text-[#F8F7FC] hover:border-[#22D3EE]'
                      }`}
                    >
                      {pin.label}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/10 bg-[#121222] px-5 py-4">
                <p className="text-xs font-semibold text-[#FF8A5B]">{activePin.label}</p>
                <p className="mt-1 text-sm text-[#E4E2F2]">{activePin.detail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Navigation Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9F9CB8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.fullTitle}. Founded by {SHOP_INFO.founder}. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#services" className="transition-colors hover:text-[#F8F7FC]">
              Services
            </a>
            <a href="#barbers" className="transition-colors hover:text-[#F8F7FC]">
              Founder
            </a>
            <a href="#gallery" className="transition-colors hover:text-[#F8F7FC]">
              Gallery
            </a>
            <a href="#booking" className="transition-colors hover:text-[#F8F7FC]">
              Book Slot
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cut Zone on Instagram"
              className="inline-flex items-center gap-1.5 text-[#F472B6] transition-colors hover:text-[#F9A8D4]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
