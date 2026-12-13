'use client';

import React from 'react';
import Image from 'next/image';
import { Clock, MapPin, Phone } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { Reveal } from '../ui/Reveal';
import { Parallax } from '../ui/Parallax';
import { img } from '../../assets';

const nav = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#profissionais', label: 'Profissionais' },
  { href: '#boutique', label: 'Boutique' },
  { href: '#depoimentos', label: 'Avaliações de clientes' },
];

const headingClass = 'mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-rose';

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer id="contato" className="relative overflow-hidden border-t border-plum-800 bg-ink text-lilac">
      <Parallax speed={10} rotate={4} className="pointer-events-none absolute -left-56 -bottom-8 w-[30rem] opacity-35 max-lg:hidden">
        <Image src={img("planta-folhagem-baixa.webp")} alt="" width={1200} height={500} className="h-auto w-full" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-20 sm:px-8">
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-12 gap-y-10 border-b border-plum-800 pb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" stroke="#d391b0" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="22" cy="22" r="20" />
                <path d="M22 34V16" />
                <path d="M22 24c-6 0-9-4-9-9 6 0 9 4 9 9Z" />
                <path d="M22 20c5 0 8-3 8-8-5 0-8 3-8 8Z" />
              </svg>
              <span className="font-display text-2xl italic text-paper">Salão &amp; Boutique</span>
            </div>
            <p className="max-w-xs text-[13px] leading-relaxed">
              Cuidado profissional com atendimento sob medida e uma boutique com a mesma linha usada no salão.
            </p>
            <button
              type="button"
              onClick={() => openBooking()}
              className="mt-1 inline-flex min-h-11 w-fit items-center rounded-[4px] bg-rose px-6 text-[13px] font-semibold text-ink transition-colors hover:bg-blush"
            >
              Agendar horário
            </button>
          </div>

          <div>
            <h3 className={headingClass}>Navegação</h3>
            <nav className="flex flex-col text-sm">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="flex min-h-8 items-center transition-colors hover:text-paper">
                  {n.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className={headingClass}>Horário de funcionamento</h3>
            <div className="flex flex-col gap-3.5 text-[13px] leading-snug">
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose" aria-hidden="true" />
                <div>
                  <div className="font-medium text-mist">Terça a sexta-feira</div>
                  <div>09:00 às 19:00</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose" aria-hidden="true" />
                <div>
                  <div className="font-medium text-mist">Sábado</div>
                  <div>08:30 às 18:00</div>
                </div>
              </div>
              <div className="text-xs text-[#a08ca6]">Domingo e segunda: fechado.</div>
            </div>
          </div>

          <div>
            <h3 className={headingClass}>Localização e contato</h3>
            <div className="flex flex-col gap-3.5 text-[13px] leading-snug">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose" aria-hidden="true" />
                <span>
                  [ENDEREÇO], [BAIRRO]
                  <br />
                  [CIDADE, ESTADO]
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-[18px] w-[18px] shrink-0 text-rose" aria-hidden="true" />
                <span>[TELEFONE]</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d391b0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".6" fill="#d391b0" />
                </svg>
                <span>[@INSTAGRAM]</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-between gap-3 pt-7 text-xs text-[#a08ca6]">
          <span>© 2026 Um projeto da Crivo Studios. Projeto ilustrativo.</span>
          <span>Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
