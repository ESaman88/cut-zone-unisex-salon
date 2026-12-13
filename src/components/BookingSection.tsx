import { useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Scissors,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import {
  BARBERS,
  SERVICES,
  SHOP_INFO,
  TIME_SLOTS,
  buildSlotKey,
  buildWhatsAppBookingUrl,
  type DayOption,
} from '../data/salonData';
import WhatsAppIcon from './WhatsAppIcon';

export interface ConfirmedBooking {
  reference: string;
  serviceName: string;
  durationMin: number;
  priceInr: number;
  barberName: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
}

interface BookingSectionProps {
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  selectedBarberId: string;
  onChangeBarberId: (id: string) => void;
  days: DayOption[];
  bookedSlots: Record<string, boolean>;
  onConfirmSlotBooked: (barberId: string, dateIso: string, time: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  slot?: string;
}

const STEPS = [
  { id: 1, label: '01. Service' },
  { id: 2, label: '02. Barber' },
  { id: 3, label: '03. Date & Time' },
  { id: 4, label: '04. Details' },
];

export default function BookingSection({
  selectedServiceId,
  onChangeServiceId,
  selectedBarberId,
  onChangeBarberId,
  days,
  bookedSlots,
  onConfirmSlotBooked,
}: BookingSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(days[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<ConfirmedBooking | null>(null);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0],
    [selectedServiceId],
  );

  const selectedDay = useMemo(
    () => days.find((d) => d.iso === selectedDateIso) ?? days[0],
    [days, selectedDateIso],
  );

  const resolveAvailableBarberForSlot = (dateIso: string, time: string): string | null => {
    if (selectedBarberId !== 'any') {
      const isTaken = Boolean(bookedSlots[buildSlotKey(selectedBarberId, dateIso, time)]);
      return isTaken ? null : selectedBarberId;
    }
    const freeBarber = BARBERS.find(
      (b) => !bookedSlots[buildSlotKey(b.id, dateIso, time)],
    );
    return freeBarber ? freeBarber.id : null;
  };

  const isTimeBooked = (time: string): boolean => {
    return resolveAvailableBarberForSlot(selectedDateIso, time) === null;
  };

  const selectedBarberName = useMemo(() => {
    if (selectedBarberId === 'any') return 'Any Available Barber';
    return BARBERS.find((b) => b.id === selectedBarberId)?.name ?? 'Any Available Barber';
  }, [selectedBarberId]);

  const dateDisplayLabel = selectedDay
    ? `${selectedDay.label} (${selectedDay.dayNumber} ${selectedDay.monthShort})`
    : 'Select date';

  const whatsappLiveUrl = buildWhatsAppBookingUrl({
    serviceName: selectedService.name,
    barberName: selectedBarberName,
    dateLabel: dateDisplayLabel,
    time: selectedTime || 'Flexible time',
    priceInr: selectedService.priceInr,
    clientName: fullName.trim() || undefined,
    clientPhone: phone.trim() || undefined,
  });

  const handleSelectBarber = (barberId: string) => {
    onChangeBarberId(barberId);
    if (selectedTime) {
      const taken =
        barberId === 'any'
          ? BARBERS.every((b) => bookedSlots[buildSlotKey(b.id, selectedDateIso, selectedTime)])
          : Boolean(bookedSlots[buildSlotKey(barberId, selectedDateIso, selectedTime)]);
      if (taken) {
        setSelectedTime('');
      }
    }
  };

  const handleSelectDate = (iso: string) => {
    setSelectedDateIso(iso);
    if (selectedTime) {
      const free = resolveAvailableBarberForSlot(iso, selectedTime);
      if (!free) {
        setSelectedTime('');
      }
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!selectedTime || isTimeBooked(selectedTime)) {
      nextErrors.slot = 'Please pick an available date and time slot before confirming.';
    }

    if (fullName.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for your booking receipt.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const assignedBarberId = resolveAvailableBarberForSlot(selectedDateIso, selectedTime);
    if (!assignedBarberId) {
      setErrors({ slot: 'That slot was just reserved. Please pick another time.' });
      setActiveStep(3);
      return;
    }

    const assignedBarber = BARBERS.find((b) => b.id === assignedBarberId);
    onConfirmSlotBooked(assignedBarberId, selectedDateIso, selectedTime);

    const refNumber = `CZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      reference: refNumber,
      serviceName: selectedService.name,
      durationMin: selectedService.durationMin,
      priceInr: selectedService.priceInr,
      barberName: assignedBarber ? assignedBarber.name : 'Assigned Stylist',
      dateLabel: dateDisplayLabel,
      time: selectedTime,
      clientName: fullName.trim(),
      clientPhone: phone.trim(),
      clientEmail: email.trim(),
    });
  };

  const handleBookAnother = () => {
    setConfirmation(null);
    setSelectedTime('');
    setErrors({});
    setActiveStep(3);
  };

  const goNext = () => {
    if (activeStep === 3 && !selectedTime) {
      setErrors({ slot: 'Select an available time slot to continue.' });
      return;
    }
    setErrors({});
    setActiveStep((prev) => Math.min(4, prev + 1));
  };

  const goBack = () => {
    setErrors({});
    setActiveStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0B14] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,67,147,0.14)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] bottom-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="vivid-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
              Instant Chair Reservation
            </p>
          </div>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#F8F7FC] sm:text-4xl [text-wrap:balance]">
            Reserve your slot online or via WhatsApp
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B7B5CC]">
            Pick your service, stylist, and time over the next 14 days, then confirm directly or
            send your slot straight to WhatsApp.
          </p>
        </motion.div>

        {/* Step Navigation Bar with vivid animated gradient progress */}
        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#151526] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          <div className="h-1 w-full bg-white/5">
            <motion.div
              className="vivid-gradient h-full"
              initial={false}
              animate={{ width: `${(activeStep / 4) * 100}%` }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div
            role="tablist"
            aria-label="Booking Steps"
            className="grid grid-cols-2 gap-1.5 p-1.5 sm:grid-cols-4"
          >
            {STEPS.map((step) => {
              const isCurrent = activeStep === step.id;
              const isCompleted =
                (step.id === 1 && Boolean(selectedServiceId)) ||
                (step.id === 2 && Boolean(selectedBarberId)) ||
                (step.id === 3 && Boolean(selectedTime));

              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => {
                    setErrors({});
                    setActiveStep(step.id);
                  }}
                  className={`relative flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                    isCurrent ? 'text-white' : 'text-[#B7B5CC] hover:text-[#F8F7FC]'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="booking-step-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="vivid-gradient absolute inset-0 rounded-lg"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{step.label}</span>
                  {isCompleted && !isCurrent && (
                    <Check
                      className="relative z-10 h-3.5 w-3.5 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-column Booking Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Animated Step Contents */}
          <div className="rounded-xl border border-white/10 bg-[#151526] p-5 shadow-[0_18px_48px_rgba(0,0,0,0.45)] sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              {/* STEP 1: SELECT SERVICE */}
              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#F8F7FC]">
                        1. Select Service
                      </h3>
                      <p className="mt-1 text-sm text-[#B7B5CC]">
                        Choose from haircuts, beard rituals, or clinical skin care.
                      </p>
                    </div>

                    <div className="sm:w-64">
                      <label htmlFor="service-select" className="sr-only">
                        Quick select service
                      </label>
                      <select
                        id="service-select"
                        value={selectedServiceId}
                        onChange={(e) => onChangeServiceId(e.target.value)}
                        className="min-h-[42px] w-full rounded-lg border border-white/15 bg-[#0B0B14] px-3 py-2 text-sm text-[#F8F7FC] focus:border-[#FF6B35] focus:outline-none"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} — ₹{service.priceInr}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const isSelected = service.id === selectedServiceId;
                      return (
                        <motion.button
                          key={service.id}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => onChangeServiceId(service.id)}
                          className={`flex min-h-[44px] cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                            isSelected
                              ? 'border-[#FF6B35] bg-gradient-to-br from-[#281A33] to-[#1B1930] shadow-[0_8px_22px_rgba(255,107,53,0.18)]'
                              : 'border-white/10 bg-[#0F0F1C] hover:border-[#8B5CF6]/65'
                          }`}
                        >
                          <div className="flex w-full items-start justify-between gap-3">
                            <span className="text-sm font-semibold text-[#F8F7FC]">
                              {service.name}
                            </span>
                            <span className="shrink-0 text-sm font-bold text-[#22D3EE] tabular-nums">
                              ₹{service.priceInr}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-[#B7B5CC] tabular-nums">
                            {service.category} · {service.durationMin} min
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: CHOOSE BARBER */}
              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="font-display text-2xl font-semibold text-[#F8F7FC]">
                      2. Choose Stylist
                    </h3>
                    <p className="mt-1 text-sm text-[#B7B5CC]">
                      Book directly with founder Md. Shakeel or select any available chair.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelectBarber('any')}
                      className={`flex cursor-pointer items-center gap-4 rounded-lg border p-4 text-left transition-colors duration-150 sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                        selectedBarberId === 'any'
                          ? 'border-[#FF6B35] bg-gradient-to-br from-[#281A33] to-[#1B1930]'
                          : 'border-white/10 bg-[#0F0F1C] hover:border-[#8B5CF6]/65'
                      }`}
                    >
                      <div className="vivid-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#F8F7FC]">
                          Any Available Barber
                        </p>
                        <p className="mt-0.5 text-xs text-[#B7B5CC]">
                          Matches you with the earliest open chair at your selected time.
                        </p>
                      </div>
                      {selectedBarberId === 'any' && (
                        <Check className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                      )}
                    </motion.button>

                    {BARBERS.map((barber) => {
                      const isSelected = selectedBarberId === barber.id;
                      return (
                        <motion.button
                          key={barber.id}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => handleSelectBarber(barber.id)}
                          className={`flex cursor-pointer items-start gap-4 rounded-lg border p-4 text-left transition-colors duration-150 sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                            isSelected
                              ? 'border-[#FF6B35] bg-gradient-to-br from-[#281A33] to-[#1B1930]'
                              : 'border-white/10 bg-[#0F0F1C] hover:border-[#8B5CF6]/65'
                          }`}
                        >
                          <div className="font-display vivid-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white">
                            {barber.monogram}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="truncate text-sm font-semibold text-[#F8F7FC]">
                                {barber.name}
                              </p>
                              {isSelected && (
                                <Check
                                  className="h-4 w-4 shrink-0 text-[#22D3EE]"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <p className="mt-0.5 text-xs font-semibold text-[#FF8A5B]">
                              {barber.role}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#B7B5CC]">
                              {barber.specialty}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: PICK DATE & TIME */}
              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="font-display text-2xl font-semibold text-[#F8F7FC]">
                      3. Pick Date & Time
                    </h3>
                    <p className="mt-1 text-sm text-[#B7B5CC]">
                      Live availability for{' '}
                      <span className="font-semibold text-[#F8F7FC]">{selectedBarberName}</span>.
                    </p>
                  </div>

                  {/* Date Selector */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold text-[#B7B5CC]">
                      Select Date (Next 14 Days)
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                      {days.map((day, idx) => {
                        const isSelected = day.iso === selectedDateIso;
                        return (
                          <motion.button
                            key={day.iso}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSelectDate(day.iso)}
                            className={`flex min-h-[70px] cursor-pointer flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                              isSelected
                                ? 'vivid-gradient border-transparent text-white shadow-[0_6px_18px_rgba(232,67,147,0.35)]'
                                : 'border-white/10 bg-[#0F0F1C] text-[#F8F7FC] hover:border-[#8B5CF6]'
                            }`}
                          >
                            <span
                              className={`text-[11px] font-medium ${
                                isSelected ? 'text-white/85' : 'text-[#9F9CB8]'
                              }`}
                            >
                              {idx === 0 ? 'Today' : day.weekday}
                            </span>
                            <span className="mt-0.5 text-base font-bold tabular-nums">
                              {day.dayNumber}
                            </span>
                            <span
                              className={`text-[11px] ${
                                isSelected ? 'text-white/85' : 'text-[#9F9CB8]'
                              }`}
                            >
                              {day.monthShort}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="mt-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#B7B5CC]">
                        Select Time Slot · {selectedDay?.label}
                      </p>
                      <p className="text-xs text-[#9F9CB8]">Available vs. Booked</p>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                      {TIME_SLOTS.map((time) => {
                        const booked = isTimeBooked(time);
                        const isSelected = selectedTime === time && !booked;

                        return (
                          <motion.button
                            key={time}
                            type="button"
                            disabled={booked}
                            whileHover={booked ? undefined : { y: -2 }}
                            whileTap={booked ? undefined : { scale: 0.97 }}
                            onClick={() => {
                              setErrors((prev) => ({ ...prev, slot: undefined }));
                              setSelectedTime(time);
                            }}
                            className={`flex min-h-[46px] flex-col items-center justify-center rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                              booked
                                ? 'cursor-not-allowed border-white/5 bg-[#0B0B14] text-[#53516A]'
                                : isSelected
                                  ? 'vivid-gradient cursor-pointer border-transparent font-semibold text-white shadow-[0_6px_18px_rgba(255,107,53,0.35)]'
                                  : 'cursor-pointer border-white/15 bg-[#0F0F1C] text-[#F8F7FC] hover:border-[#22D3EE] hover:text-[#22D3EE]'
                            }`}
                          >
                            <span className={booked ? 'line-through' : ''}>{time}</span>
                            {booked && (
                              <span className="mt-0.5 text-[10px] font-normal text-[#63617D]">
                                Booked
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    {errors.slot && (
                      <p role="alert" className="mt-3 text-xs font-semibold text-[#FB7185]">
                        {errors.slot}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CLIENT DETAILS & CONFIRMATION */}
              {activeStep === 4 && (
                <motion.form
                  key="step-4"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  id="booking-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="font-display text-2xl font-semibold text-[#F8F7FC]">
                      4. Client Details & Confirmation
                    </h3>
                    <p className="mt-1 text-sm text-[#B7B5CC]">
                      Confirm directly on site or send your slot summary to our WhatsApp desk.
                    </p>
                  </div>

                  {errors.slot && (
                    <div
                      role="alert"
                      className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-[#FB7185]/40 bg-[#FB7185]/10 px-4 py-3 text-xs text-[#F8F7FC]"
                    >
                      <span>{errors.slot}</span>
                      <button
                        type="button"
                        onClick={() => setActiveStep(3)}
                        className="shrink-0 cursor-pointer font-semibold text-[#FF8A5B] underline"
                      >
                        Pick Time
                      </button>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold text-[#E4E2F2]"
                      >
                        Full Name
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="e.g., Rohan Kapoor"
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B14] px-3.5 py-2.5 text-sm text-[#F8F7FC] placeholder-[#6B6985] focus:border-[#FF6B35] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FB7185]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-semibold text-[#E4E2F2]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="+91 98100 00000"
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B14] px-3.5 py-2.5 text-sm text-[#F8F7FC] placeholder-[#6B6985] focus:border-[#FF6B35] focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#FB7185]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-semibold text-[#E4E2F2]"
                      >
                        Email Address
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="rohan@example.com"
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B14] px-3.5 py-2.5 text-sm text-[#F8F7FC] placeholder-[#6B6985] focus:border-[#FF6B35] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#FB7185]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#E4E2F2] transition-colors hover:border-white/35"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1FAF6B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#19945A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF6B]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Book via WhatsApp</span>
                      </a>

                      <button
                        type="submit"
                        className="vivid-gradient inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(232,67,147,0.3)] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                      >
                        Confirm Appointment
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Step footer controls for steps 1-3 */}
            {activeStep < 4 && (
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                {activeStep > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#E4E2F2] transition-colors hover:border-white/35"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#9F9CB8]">
                    Step 1 of 4 · Select a service to proceed
                  </span>
                )}

                <button
                  type="button"
                  onClick={goNext}
                  className="vivid-gradient inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(255,107,53,0.28)] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                >
                  <span>Continue</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Right Panel: Dark Colorful Appointment Pass */}
          <aside
            aria-label="Booking Summary"
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#8B5CF6]/35 bg-gradient-to-b from-[#1D1833] via-[#151526] to-[#11111F] shadow-[0_20px_50px_rgba(0,0,0,0.5)] lg:col-span-4"
          >
            <div>
              <div className="vivid-gradient h-1.5 w-full" aria-hidden="true" />
              <div className="p-6">
                <p className="text-xs font-semibold tracking-wide text-[#F472B6]">
                  Appointment Pass
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#F8F7FC]">
                  Your Cut Zone Visit
                </h3>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Scissors className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs text-[#9F9CB8]">Service</dt>
                      <dd className="mt-0.5 font-medium text-[#F8F7FC]">
                        {selectedService.name}
                      </dd>
                      <dd className="text-xs text-[#9F9CB8] tabular-nums">
                        {selectedService.durationMin} minutes
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs text-[#9F9CB8]">Stylist</dt>
                      <dd className="mt-0.5 font-medium text-[#F8F7FC]">
                        {selectedBarberName}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs text-[#9F9CB8]">Date</dt>
                      <dd className="mt-0.5 font-medium text-[#F8F7FC] tabular-nums">
                        {dateDisplayLabel}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs text-[#9F9CB8]">Time Slot</dt>
                      <dd
                        className={`mt-0.5 font-medium tabular-nums ${
                          selectedTime ? 'text-[#22D3EE]' : 'text-[#9F9CB8]'
                        }`}
                      >
                        {selectedTime || 'Not selected yet'}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-dashed border-white/15 bg-[#0D0D18]/85 p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#B7B5CC]">Estimated Total</span>
                <span className="font-display text-3xl font-semibold text-[#22D3EE] tabular-nums">
                  ₹{selectedService.priceInr}
                </span>
              </div>

              <a
                href={whatsappLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1FAF6B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#19945A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF6B]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Slot via WhatsApp</span>
              </a>

              <p className="mt-3 text-xs text-[#9F9CB8]">
                {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Confirmation Ticket Modal */}
      <AnimatePresence>
        {confirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-confirmed-heading"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-[#8B5CF6]/40 bg-[#151526] shadow-2xl"
            >
              <div className="vivid-gradient h-1.5 w-full" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#22D3EE] tabular-nums">
                      Booking Confirmed · Ref {confirmation.reference}
                    </p>
                    <h3
                      id="booking-confirmed-heading"
                      className="font-display mt-1.5 text-2xl font-semibold text-[#F8F7FC]"
                    >
                      Your chair is reserved
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleBookAnother}
                    aria-label="Close confirmation dialog"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#B7B5CC] transition-colors hover:text-[#F8F7FC]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#B7B5CC]">
                  Thank you,{' '}
                  <span className="font-semibold text-[#F8F7FC]">{confirmation.clientName}</span>.
                  This slot is locked for this session so it cannot be double-booked.
                </p>

                <dl className="mt-6 space-y-3 rounded-lg border border-white/10 bg-[#0B0B14] p-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9F9CB8]">Service</dt>
                    <dd className="text-right font-medium text-[#F8F7FC]">
                      {confirmation.serviceName} ({confirmation.durationMin} min)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9F9CB8]">Stylist</dt>
                    <dd className="text-right font-medium text-[#F8F7FC]">
                      {confirmation.barberName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9F9CB8]">Date & Time</dt>
                    <dd className="text-right font-semibold text-[#FF8A5B] tabular-nums">
                      {confirmation.dateLabel} at {confirmation.time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9F9CB8]">Contact</dt>
                    <dd className="text-right text-[#E4E2F2] tabular-nums">
                      {confirmation.clientPhone} · {confirmation.clientEmail}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-dashed border-white/15 pt-3">
                    <dt className="text-[#9F9CB8]">Total Due at Studio</dt>
                    <dd className="font-display text-xl font-semibold text-[#22D3EE] tabular-nums">
                      ₹{confirmation.priceInr}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={buildWhatsAppBookingUrl({
                      reference: confirmation.reference,
                      serviceName: confirmation.serviceName,
                      barberName: confirmation.barberName,
                      dateLabel: confirmation.dateLabel,
                      time: confirmation.time,
                      priceInr: confirmation.priceInr,
                      clientName: confirmation.clientName,
                      clientPhone: confirmation.clientPhone,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1FAF6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#19945A] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send to WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleBookAnother}
                    className="vivid-gradient min-h-[44px] w-full cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold text-white sm:w-auto"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
