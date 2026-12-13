'use client';

import React from 'react';
import Image from 'next/image';
import { MobileTitle, SectionLabel, SectionLight } from '../ui/Light';
import { Reveal } from '../ui/Reveal';
import { img } from '../../assets';

const tiles = [
  {
    src: img("galeria-bancadas-natural.webp"),
    alt: 'Bancadas de atendimento com espelhos em arco e poltronas de veludo',
    label: 'Espaço e bancadas',
    className: 'col-span-2 min-h-72 md:row-span-2',
  },
  {
    src: img("galeria-tratamento.webp"),
    alt: 'Profissional aplicando tratamento capilar',
    label: 'Tratamento capilar',
    className: 'min-h-44 md:col-start-3 md:row-start-1',
  },
  {
    src: img("galeria-detalhes.webp"),
    alt: 'Bandeja de mármore com frascos, escova e arranjo de flores secas',
    label: 'Detalhes de design',
    className: 'min-h-44 md:col-start-4 md:row-start-1',
  },
  {
    src: img("galeria-lavatorios-natural.webp"),
    alt: 'Área de lavatórios com espelhos redondos',
    label: 'Área de lavatórios e bem-estar',
    className: 'col-span-2 md:col-span-2 md:col-start-3 md:row-start-2 min-h-44',
  },
];

export function SalonGallerySection() {
  return (
    <div
      id="espaco"
      className="relative z-20 -mt-11 overflow-hidden bg-blush text-ink"
      style={{ clipPath: 'polygon(0 44px, 50% 0, 100% 44px, 100% 100%, 50% calc(100% - 44px), 0 100%)' }}
    >
      <SectionLight tone="light" />
      <section className="relative mx-auto max-w-7xl px-5 pb-40 pt-28 sm:px-8">
        <Reveal className="mb-8 sm:hidden">
          <SectionLabel className="text-plum-700" line="bg-plum-600">AMBIENTE &amp; CONFORTO</SectionLabel>
          <MobileTitle first="Um espaço para" second="você relaxar." className="text-ink" accent="text-plum-600" />
          <p className="mt-3 text-sm leading-relaxed text-plum-700">
            Bancadas amplas, área de lavatórios e detalhes de design que fazem do atendimento um momento de bem-estar.
          </p>
        </Reveal>
        <Reveal className="max-sm:hidden mb-10 flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
          <div className="max-w-xl flex-1 basis-96">
            <div className="mb-3.5 text-xs tracking-[0.3em] text-plum-600">AMBIENTE &amp; CONFORTO</div>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-medium uppercase leading-[0.95] tracking-[-0.005em]">
              Um espaço pensado para você relaxar
            </h2>
          </div>
          <p className="max-w-md flex-1 basis-80 text-[15px] leading-relaxed text-plum-700">
            Bancadas amplas, área de lavatórios e detalhes de design que fazem do atendimento um momento de bem-estar.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-[repeat(2,230px)]">
          {tiles.map((t, i) => (
            <Reveal key={t.src} delay={i * 0.08} className={`${t.className} group relative overflow-hidden rounded-[3px]`}>
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="graded object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 text-[11px] tracking-[0.12em] text-paper">
                {t.label.toUpperCase()}
              </span>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
