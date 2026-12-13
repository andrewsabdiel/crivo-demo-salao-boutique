'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { salonServices, salonProfessionals } from '../../data/salonData';
import { ServiceCategory } from '../../types/salon';
import { useBooking } from '../../context/BookingContext';
import { MobileTitle, SectionLabel } from '../ui/Light';
import { Reveal } from '../ui/Reveal';

const categories: ServiceCategory[] = [
  'Cabelo & Corte',
  'Alisamentos & Químicas',
  'Sobrancelhas & Olhar',
  'Unhas & Spa',
];

const formatDuration = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Cabelo & Corte');
  const { openBooking } = useBooking();

  const filtered = salonServices.filter((s) => s.category === activeCategory);

  const handleBookService = (serviceId: string) => {
    const qualifiedProf = salonProfessionals.find((p) => p.serviceIds.includes(serviceId));
    openBooking(qualifiedProf, serviceId);
  };

  return (
    <section id="servicos" className="relative">
      <div className="mx-auto max-w-7xl px-5 pb-40 pt-12 sm:px-8">
        <Reveal className="mb-8 sm:hidden">
          <SectionLabel>CARTA DE SERVIÇOS</SectionLabel>
          <MobileTitle first="Nossos" second="serviços." />
          <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-lilac">Do corte às unhas, cada atendimento pensado sob medida.</p>
        </Reveal>
        <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 max-sm:hidden">
          <h2 className="font-display text-[clamp(34px,4.6vw,60px)] font-medium uppercase leading-[0.92] tracking-[-0.01em] text-paper">
            Nossos
            <br />
            serviços
          </h2>
          <div className="max-w-sm sm:text-right">
            <div className="mb-2.5 text-[11px] tracking-[0.32em] text-blush">CARTA DE SERVIÇOS</div>
            <p className="font-display text-xl italic leading-snug text-mist">
              Do corte às unhas, cada atendimento pensado sob medida.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mb-9">
          <div role="tablist" aria-label="Categorias de serviços" className="flex gap-2.5 max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:[scrollbar-width:none] sm:flex-wrap [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative min-h-11 shrink-0 whitespace-nowrap rounded-[4px] border px-5 text-[13px] font-semibold transition-colors ${
                    active ? 'border-rose text-ink' : 'border-blush/40 text-mist hover:border-blush'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="service-tab"
                      className="absolute inset-0 rounded-[4px] bg-rose"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            role="tabpanel"
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5"
          >
            {filtered.map((service) => (
              <motion.article
                key={service.id}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                whileHover={{ y: -4 }}
                className="glass lit-card flex flex-col gap-3 rounded-[6px] p-7 shadow-[0_18px_40px_rgba(0,0,0,.3)]"
              >
                <div className="flex items-start justify-between gap-5">
                  <h3 className="font-display text-xl font-bold leading-tight text-paper">{service.title}</h3>
                  <span className="whitespace-nowrap font-display text-2xl font-semibold italic text-rose">
                    R$ {service.price}
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-lilac-soft">{service.description}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 text-xs tracking-wider text-lilac">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {formatDuration(service.durationMinutes)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookService(service.id)}
                    className="inline-flex min-h-11 items-center rounded-[4px] bg-rose px-6 text-[13px] font-semibold text-ink transition-colors hover:bg-blush"
                  >
                    Agendar
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
