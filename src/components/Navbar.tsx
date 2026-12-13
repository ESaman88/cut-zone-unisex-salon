import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Founder', href: '#barbers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileLink = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B14]/88 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-2xl font-semibold tracking-tight text-[#F8F7FC] transition-colors hover:text-[#FF8A5B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35]"
        >
          Cut Zone
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#B7B5CC] transition-colors duration-150 hover:text-[#F8F7FC] hover:underline hover:underline-offset-8 decoration-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="vivid-gradient whitespace-nowrap shrink-0 cursor-pointer rounded-md px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(232,67,147,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_26px_rgba(255,107,53,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#F8F7FC] transition-colors hover:border-[#FF6B35] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/10 bg-[#121220] px-4 py-4 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileLink}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#E4E2F2] transition-colors hover:bg-white/5 hover:text-[#FF8A5B]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleMobileBook}
                className="vivid-gradient mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold text-white"
              >
                Book Your Slot
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
