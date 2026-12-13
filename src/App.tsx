import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesMenu from './components/ServicesMenu';
import BookingSection from './components/BookingSection';
import BarbersAndGallery from './components/BarbersAndGallery';
import LocationFooter from './components/LocationFooter';
import WhatsAppIcon from './components/WhatsAppIcon';
import {
  SERVICES,
  buildSlotKey,
  buildWhatsAppBookingUrl,
  getInitialBookedSlots,
  getNextDays,
  type Barber,
  type ServiceItem,
} from './data/salonData';

export default function App() {
  const days = useMemo(() => getNextDays(14), []);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');
  const [bookedSlots, setBookedSlots] = useState<Record<string, boolean>>(() =>
    getInitialBookedSlots(days),
  );

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0],
    [selectedServiceId],
  );

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceFromMenu = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
    scrollToBooking();
  };

  const handleSelectBarberFromTeam = (barber: Barber) => {
    setSelectedBarberId(barber.id);
    scrollToBooking();
  };

  const handleConfirmSlotBooked = (barberId: string, dateIso: string, time: string) => {
    const key = buildSlotKey(barberId, dateIso, time);
    setBookedSlots((prev) => ({ ...prev, [key]: true }));
  };

  const floatingWhatsAppUrl = buildWhatsAppBookingUrl({
    serviceName: selectedService.name,
    priceInr: selectedService.priceInr,
  });

  return (
    <div className="min-h-screen bg-[#0B0B14] text-[#F8F7FC]">
      <Navbar onBookClick={scrollToBooking} />
      <main>
        <Hero onBookClick={scrollToBooking} />
        <ServicesMenu
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceFromMenu}
        />
        <BookingSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          selectedBarberId={selectedBarberId}
          onChangeBarberId={setSelectedBarberId}
          days={days}
          bookedSlots={bookedSlots}
          onConfirmSlotBooked={handleConfirmSlotBooked}
        />
        <BarbersAndGallery
          selectedBarberId={selectedBarberId}
          onSelectBarberForBooking={handleSelectBarberFromTeam}
        />
      </main>
      <LocationFooter />

      {/* Floating WhatsApp Quick-Book Action */}
      <motion.a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -2 }}
        aria-label="Book your slot on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-10 items-center gap-2 rounded-full bg-[#1FAF6B] px-4 text-xs font-semibold text-white shadow-[0_8px_28px_rgba(31,175,107,0.42)] transition-colors hover:bg-[#19945A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF6B] sm:bottom-6 sm:right-6 sm:h-11 sm:px-5 sm:text-sm"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="whitespace-nowrap">WhatsApp Book</span>
      </motion.a>
    </div>
  );
}
