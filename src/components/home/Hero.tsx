'use client';

import { Car, MapPin, CalendarDays, ChevronDown, Mountain, Clock, Users, ArrowRight, Star, Users2, Clock3, ShieldCheck, TimerReset } from 'lucide-react';
import { ButtonLink, Container } from '@/components/ui/primitives';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PlaceField } from '@/components/booking/PlaceField';
import { getPublicConfig } from '@/lib/public-config';
import type { PlaceValue } from '@/lib/types';
import type { HomeContent } from '@/content/home';

const heroImage = '/images/home/hero.png';

const trustBadgeIcons = [Star, Users2, Clock3, ShieldCheck];

export function Hero({
  content,
  locale,
  googleBrowserKey: initialKey = '',
}: {
  content: HomeContent['hero'];
  locale: string;
  googleBrowserKey?: string;
}) {
  const router = useRouter();
  
  const [googleBrowserKey, setGoogleBrowserKey] = useState(initialKey);
  const [pickup, setPickup] = useState<PlaceValue | null>(null);
  const [dropoff, setDropoff] = useState<PlaceValue | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState(1);

  useEffect(() => {
    if (initialKey) return;
    getPublicConfig()
      .then((config) => {
        if (config.googleMapsBrowserKey) {
          setGoogleBrowserKey(config.googleMapsBrowserKey);
        }
      })
      .catch(() => undefined);
  }, [initialKey]);

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !dropoff) return;

    const params = new URLSearchParams({
      from: pickup.text,
      to: dropoff.text,
      ...(date && { date }),
      ...(time && { time }),
      passengers: passengers.toString(),
    });

    router.push(`/book?${params.toString()}`);
  };

  return (
    <section className="relative isolate bg-[#0d1b2a] pt-12 pb-24 md:pt-16 md:pb-32 z-20">
      
      <div
        className="absolute inset-0 overflow-hidden"
        role="img"
        aria-label="Uniformed chauffeur opening the door of a black Mercedes-Benz in front of a Swiss hotel"
      >
        <div
          className="absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,27,42,0.95)_0%,rgba(13,27,42,0.85)_35%,rgba(13,27,42,0.2)_65%,transparent_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,27,42,0.8)_0%,transparent_20%,rgba(13,27,42,0.6)_100%)]" aria-hidden="true" />
      </div>

      <Container className="relative flex h-full flex-col justify-start pt-12 md:pt-16">
        <div className="max-w-2xl">
          
          <div data-header-solid-trigger className="mb-2 flex items-center gap-3">
            <span className="h-px w-8 bg-[#f1c75b]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">
              {content.eyebrow}
            </p>
          </div>

          <h1 className="text-4xl font-bold leading-[1.1] text-white md:text-5xl lg:text-6xl"
              style={{ textShadow: '0.5px 0 0 currentColor, -0.5px 0 0 currentColor, 0 0.5px 0 currentColor, 0 -0.5px 0 currentColor' }}
          >{content.title}
          </h1>

          <p className="mt-2 max-w-md text-sm font-medium leading-relaxed text-gray-100 drop-shadow-md md:text-base">
            {content.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link 
              href="/book" 
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f1c75b] px-6 py-2.5 text-[12px] font-bold text-[#0d1b2a] shadow-sm transition hover:bg-[#e0b54a]" >
              <Car size={16} strokeWidth={2.5} /> {content.bookTransfer}
            </Link>
            
            <ButtonLink 
              href="/trips" 
              variant="outline"
              className="!rounded-full !border-white/50 !bg-black/20 backdrop-blur-sm !px-6 !py-2.5 !text-[12px] !font-bold !text-white hover:!border-white hover:!bg-white/20"
            >
              <MapPin size={16} strokeWidth={2} className="mr-2" /> {content.exploreDayTrips}
            </ButtonLink>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-white/20 pt-3 md:gap-6">
            {content.trustBadges.map(({ title, subtitle }, i) => {
              const Icon = trustBadgeIcons[i];
              return (
              <div key={i} className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f1c75b]/50 bg-[#0d1b2a]/50 backdrop-blur-md">
                  <Icon size={14} className="text-[#f1c75b]" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs font-bold text-white">{title}</span>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-gray-300">{subtitle}</span>
                </div>
              </div>
              );
            })}
          </div>

        </div>
      </Container>

<div className="relative mt-8 w-full max-w-[1150px] px-4 md:absolute md:bottom-0 md:left-1/2 md:z-50 md:-translate-x-1/2 md:translate-y-1/2">
  <div className="relative flex flex-col">

    <div className="relative z-10 flex w-fit items-center gap-1 rounded-t-[24px] rounded-tr-[24px] border border-b-0 border-gray-100 bg-white p-1 shadow-[0_-8px_20px_rgba(13,27,42,0.05)]">
      <button
        type="button"
        className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0d1b2a] px-4 py-2.5 text-[11px] font-bold text-white shadow-sm transition sm:px-6 sm:text-xs"
      >
        <Car size={16} />
        {content.transferTab}
      </button>
      <Link
        href="/trips"
        className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-bold text-[#0d1b2a] transition hover:bg-[#fff8e8] hover:text-[#8a5b00] sm:px-6 sm:text-xs"
      >
        <Mountain size={16} />
        {content.dayTripTab}
      </Link>
      <Link
        href={`/${locale}/hourly-chauffeur`}
        className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#f1c75b]/45 bg-[#fff8e8] px-4 py-2.5 text-[11px] font-bold text-[#6f4d08] transition hover:border-[#f1c75b] hover:bg-[#f1c75b] hover:text-[#0d1b2a] sm:px-6 sm:text-xs"
      >
        <TimerReset size={16} />
        {content.hourlyHireTab}
      </Link>
    </div>

    <form onSubmit={handleBookNow} className="-mt-[1px] rounded-[24px] rounded-tl-none border border-gray-100 bg-white p-4 pb-5 shadow-[0_20px_50px_rgba(13,27,42,0.13)] md:p-5">

     <p className="mb-3 text-xs leading-relaxed text-slate-600">
       {content.formDescription}
     </p>

     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1.35fr)_minmax(0,0.9fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.1fr)] xl:items-end xl:gap-3">
        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-bold text-[#0d1b2a]">
            {content.pickupLabel}
          </label>
          <PlaceField
            id="hero-pickup"
            value={pickup}
            onChange={setPickup}
            placeholder={content.pickupPlaceholder}
            googleBrowserKey={googleBrowserKey}
            statusPosition="overlay"
            className="w-full rounded-lg border border-gray-200 bg-white pl-8 pr-2.5 h-[44px] text-[13px] font-medium text-[#0d1b2a] placeholder:text-gray-500 transition focus:border-[#f1c75b] focus:outline-none shadow-sm"
            icon={<MapPin size={18} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#0d1b2a]" />}
          />
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-bold text-[#0d1b2a]">
            {content.destinationLabel}
          </label>
          <PlaceField
            id="hero-dropoff"
            value={dropoff}
            onChange={setDropoff}
            placeholder={content.destinationPlaceholder}
            googleBrowserKey={googleBrowserKey}
            statusPosition="overlay"
            className="w-full rounded-lg border border-gray-200 bg-white pl-8 pr-2.5 h-[44px] text-[13px] font-medium text-[#0d1b2a] placeholder:text-gray-500 transition focus:border-[#f1c75b] focus:outline-none shadow-sm"
            icon={<MapPin size={18} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#0d1b2a]" />}
          />
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-bold text-[#0d1b2a]">
            {content.dateLabel}
          </label>
          <div className="flex h-[44px] items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 shadow-sm transition focus-within:border-[#f1c75b]">
            <CalendarDays size={18} className="shrink-0 text-[#0d1b2a]" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[#0d1b2a] outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-bold text-[#0d1b2a]">
            {content.timeLabel}
          </label>
          <div className="flex h-[44px] items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 shadow-sm transition focus-within:border-[#f1c75b]">
            <Clock size={18} className="shrink-0 text-[#0d1b2a]" />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[#0d1b2a] outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-bold text-[#0d1b2a]">
            {content.passengersLabel}
          </label>
          <div className="flex h-[44px] items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 shadow-sm transition focus-within:border-[#f1c75b]">
            <Users size={18} className="shrink-0 text-[#0d1b2a]" />
            <select 
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full min-w-0 appearance-none bg-transparent text-[13px] font-medium text-[#0d1b2a] outline-none"
            >
              {content.passengers.map((passenger) => (
                <option key={passenger.value} value={passenger.value}>{passenger.label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="shrink-0 text-[#0d1b2a]" />
          </div>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="flex h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-none bg-[#f1c75b] px-4 text-[13px] font-bold text-[#0d1b2a] shadow-sm transition hover:bg-[#e0b54a]"
          >
            {content.submitLabel}
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </form>
  </div>
</div>

    </section>

  );
}
