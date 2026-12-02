import { ArrowDown, Check, Clock3, Luggage, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Container, ImagePlaceholder } from '@/components/ui/primitives';
import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';
import type { Vehicle } from '@/lib/types';

const hourlyOptions = [
  { key: 'e-class', fallbackName: 'Mercedes-Benz E-Class', price: 80, category: 'executive' },
  { key: 'v-class', fallbackName: 'Mercedes-Benz V-Class', price: 90, category: 'van' },
  { key: 's-class', fallbackName: 'Mercedes-Benz S-Class', price: 110, category: 'first_class' },
] as const;

function searchableName(vehicle: Vehicle) {
  return `${vehicle.slug} ${vehicle.name} ${vehicle.model_name ?? ''}`.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function findVehicle(vehicles: Vehicle[], key: string, category: Vehicle['category']) {
  const token = key.replace(/[^a-z0-9]/g, '');
  return vehicles.find((vehicle) => searchableName(vehicle).includes(token))
    ?? vehicles.find((vehicle) => vehicle.category === category);
}

function template(value: string, variables: Record<string, string | number>) {
  return Object.entries(variables).reduce(
    (result, [key, replacement]) => result.replaceAll(`{${key}}`, String(replacement)),
    value,
  );
}

function whatsappHref(phone: string | null | undefined, message: string) {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^00/, '');
  return `https://wa.me/${digits.length >= 7 ? digits : ''}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.04 3A12.8 12.8 0 0 0 5.05 22.36L3.2 29l6.8-1.78A12.8 12.8 0 1 0 16.04 3Zm0 23.27c-1.9 0-3.76-.51-5.38-1.47l-.39-.23-4.03 1.06 1.08-3.93-.25-.4a10.47 10.47 0 1 1 8.97 4.97Zm5.74-7.84c-.31-.16-1.86-.92-2.15-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.36.24-.68.08-.31-.16-1.32-.49-2.52-1.56a9.4 9.4 0 0 1-1.74-2.17c-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.67.76.24 1.44.21 1.98.13.6-.09 1.86-.76 2.12-1.5.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
    </svg>
  );
}

export function HourlyChauffeurPage({ content, vehicles, phone }: { content: HourlyChauffeurContent; vehicles: Vehicle[]; phone: string | null }) {
  const generalWhatsappHref = whatsappHref(phone, content.whatsapp.generalMessage);

  return (
    <div className="overflow-hidden bg-[#f8f3e9] text-[#0d1b2a]">
      <section className="relative isolate min-h-[520px] overflow-hidden bg-[#0d1b2a] text-white sm:min-h-[560px] lg:min-h-[600px]">
        <div aria-hidden="true" className="absolute inset-0">
          <img src="/images/hourly-chauffeur/Luxury%20Alpine%20Hotel%20Arrival.png" alt="" className="h-full w-full object-cover object-[68%_center] sm:object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,15,25,0.96)_0%,rgba(6,15,25,0.83)_34%,rgba(6,15,25,0.3)_61%,rgba(6,15,25,0.08)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,15,25,0.45)_0%,transparent_32%,rgba(6,15,25,0.72)_100%)]" />
        </div>
        <Container className="relative flex min-h-[520px] items-center pb-14 pt-24 sm:min-h-[560px] sm:pt-28 lg:min-h-[600px]">
          <div className="max-w-[620px]">
            <div data-header-solid-trigger className="flex items-center gap-3"><span className="h-px w-10 bg-[#f1c75b]" /><p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#f1c75b]">{content.hero.eyebrow}</p></div>
            <h1 className="mt-5 font-serif text-[2.8rem] font-semibold leading-[0.93] tracking-[-0.025em] sm:text-6xl lg:text-7xl">{content.hero.title} <span className="block text-[#f1c75b]">{content.hero.titleHighlight}</span></h1>
            <p className="mt-6 max-w-lg text-sm font-medium leading-7 text-white/80 sm:text-base">{content.hero.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#hourly-vehicles" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f1c75b] px-6 text-[12px] font-bold text-[#0d1b2a] shadow-[0_10px_30px_-14px_rgba(241,199,91,0.9)] transition hover:-translate-y-0.5 hover:bg-[#e5b947]">{content.hero.viewVehicles} <ArrowDown size={16} strokeWidth={2.4} /></a>
              <a href={generalWhatsappHref} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#f1c75b] bg-[#f1c75b] px-6 text-[12px] font-bold text-[#0d1b2a] transition hover:-translate-y-0.5 hover:bg-[#e0b54a]"><WhatsAppIcon className="h-[17px] w-[17px]" />{content.hero.whatsapp}</a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-[11px] font-semibold text-white/85">
              <span className="flex items-center gap-2"><Clock3 size={16} className="text-[#f1c75b]" />{content.hero.highlights.minimum}</span>
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#f1c75b]" />{content.hero.highlights.chauffeur}</span>
              <span className="flex items-center gap-2"><Sparkles size={16} className="text-[#f1c75b]" />{content.hero.highlights.fleet}</span>
            </div>
          </div>
        </Container>
      </section>

      <section id="hourly-vehicles" className="scroll-mt-20 py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#86620d]">{content.listing.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">{content.listing.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{content.listing.description}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
            {hourlyOptions.map((option) => {
              const vehicle = findVehicle(vehicles, option.key, option.category);
              const name = vehicle?.name ?? option.fallbackName;
              const cover = vehicle?.media.cover;
              const image = cover?.thumbnail_url ?? cover?.url ?? vehicle?.images[0];
              return (
                <article key={option.key} className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#0d1b2a]/10 bg-white shadow-[0_18px_45px_-30px_rgba(13,27,42,0.6)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#e9e2d5]">
                    {image ? <img src={image} alt={cover?.alt ?? template(content.card.imageAlt, { vehicle: name })} className="absolute inset-0 h-full w-full object-cover object-center" /> : <ImagePlaceholder label={name} className="absolute inset-0" />}
                    <span className="absolute left-4 top-4 rounded-full bg-[#0d1b2a]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white">{content.card.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-[25px] font-semibold leading-none">{name}</h3>
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-[#40516b]">
                      {vehicle && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f3e9] px-2.5 py-1.5"><Users size={13} className="text-[#9b7012]" />{template(content.card.passengers, { count: vehicle.passenger_capacity })}</span>}
                      {vehicle && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f3e9] px-2.5 py-1.5"><Luggage size={13} className="text-[#9b7012]" />{template(content.card.luggage, { count: vehicle.luggage_capacity })}</span>}
                    </div>
                    <ul className="mt-4 text-[12px] font-semibold text-slate-600">
                      <li className="flex items-center gap-2"><Check size={14} className="text-[#9b7012]" />{content.card.minimum}</li>
                    </ul>
                    <div className="mt-4 border-t border-[#0d1b2a]/10 pt-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">{content.card.rate}</p>
                      <p className="mt-1 font-serif text-3xl font-semibold leading-none">CHF {option.price}<span className="font-sans text-xs font-semibold text-slate-500"> {content.card.perHour}</span></p>
                      <p className="mt-1.5 text-[10px] font-medium text-slate-500">{template(content.card.minimumTotal, { total: option.price * 4 })}</p>
                      <a href={whatsappHref(phone, template(content.whatsapp.vehicleMessage, { vehicle: name, price: option.price }))} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f1c75b] px-4 py-2.5 text-[11px] font-bold text-[#0d1b2a] transition hover:bg-[#e0b54a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1b2a]" aria-label={template(content.card.whatsappAria, { vehicle: name })}><WhatsAppIcon className="h-4 w-4" />{content.card.whatsapp}</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
