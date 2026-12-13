'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useBooking } from '../../context/BookingContext';
import { img } from '../../assets';
import { SectionLabel } from '../ui/Light';

const ease = [0.22, 1, 0.36, 1] as const;

const callouts = [
  {
    title: 'Cuidado\nem cada\ndetalhe',
    big: true,
    sub: 'Corte, cor e alisamentos\nsob medida',
  },
  { title: 'Sobrancelhas\n& olhar', sub: 'Design, laminação\ne micropigmentação' },
  { title: 'Boutique\nhome care', sub: 'A linha do salão\nna sua casa' },
];

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="topo" className="relative">
      <MobileHero onBook={() => openBooking()} />
      <div className="mx-auto flex min-h-[620px] max-w-7xl flex-col px-5 pb-20 pt-40 max-sm:hidden sm:px-8 sm:pb-28 sm:pt-48 xl:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 36, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease }}
          className="text-center font-display text-[clamp(36px,6.4vw,92px)] font-normal leading-[0.95] tracking-[-0.02em] text-paper [text-shadow:0_4px_30px_rgba(0,0,0,.4)]"
        >
          Salão &amp; Boutique
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[10px] tracking-[0.2em] text-rose-deep sm:flex-nowrap sm:justify-between sm:whitespace-nowrap sm:text-xs sm:tracking-[0.34em]"
        >
          <span className="text-blush">AGENDAMENTO ONLINE</span>
          <span className="text-blush">TERÇA A SÁBADO</span>
        </motion.div>

        <div className="mt-8 flex flex-1 flex-wrap items-end justify-between gap-x-12 gap-y-9 sm:mt-10 sm:gap-y-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="max-w-lg flex-1 basis-80"
          >
            <p className="mb-6 text-center font-display text-[clamp(20px,2.2vw,28px)] italic leading-snug text-paper [text-shadow:0_2px_16px_rgba(0,0,0,.7)] sm:mb-7 sm:text-left">
              &ldquo;Cabelo bonito começa na cadeira e continua em casa.&rdquo;
            </p>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex min-h-[50px] items-center justify-center rounded-[4px] bg-rose px-4 text-center sm:px-9 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-blush"
              >
                Agendar horário
              </button>
              <a
                href="#boutique"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[4px] border border-blush/70 bg-ink/40 px-4 text-center backdrop-blur-sm sm:bg-transparent sm:px-9 text-sm font-medium text-paper transition-colors hover:bg-white/10"
              >
                Ver a boutique
              </a>
            </div>
          </motion.div>

          <div className="flex w-full flex-col gap-5 text-left text-paper sm:w-auto sm:basis-80 sm:gap-6 sm:text-right">
            {callouts.map((c, i) => (
              <motion.div
                key={c.title}
                className="border-l-2 border-rose/70 pl-4 sm:border-l-0 sm:pl-0"
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 + i * 0.14, ease }}
              >
                <div
                  className={`whitespace-pre-line font-display font-bold uppercase leading-[0.95] ${
                    c.big ? 'text-[clamp(26px,2.6vw,34px)]' : 'text-[22px]'
                  }`}
                >
                  {c.title}
                </div>
                <div className="mt-2 whitespace-pre-line font-display text-[13px] font-bold uppercase leading-[1.15] text-blush">
                  {c.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const mobileCards = [
  {
    title: 'Cuidado em cada detalhe',
    sub: 'Corte, cor e alisamentos sob medida.',
    icon: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
      </>
    ),
  },
  {
    title: 'Sobrancelhas & olhar',
    sub: 'Design, laminação e micropigmentação.',
    icon: (
      <>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: 'Boutique home care',
    sub: 'A linha do salão na sua casa.',
    icon: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
];

/**
 * Hero do celular: título em camadas à esquerda, foto do salão num arco à direita e a luz
 * das luminárias (brilho nas lâmpadas, feixes) caindo sobre o título e os cards.
 */
function MobileHero({ onBook }: { onBook: () => void }) {
  return (
    <div className="relative overflow-hidden px-5 pb-16 pt-[10.5rem] sm:hidden">
      {/* foto em arco, com correção de cor e brilho nas lâmpadas */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease }}
        className="absolute -right-[18px] top-[10.25rem] h-[318px] w-[214px] overflow-hidden rounded-t-full rounded-b-[4px] shadow-[0_0_0_1px_rgba(242,211,179,.28),0_-14px_50px_rgba(242,180,130,.22),0_30px_60px_rgba(0,0,0,.6)]"
      >
        <Image
          src={img('hero-salao-natural.webp')}
          alt="Interior do salão com espelhos em arco e luminárias"
          fill
          priority
          sizes="214px"
          className="graded object-cover object-[38%_0%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-[rgba(255,196,140,.55)] via-[rgba(186,110,143,.35)] to-[rgba(42,22,64,.7)] mix-blend-soft-light" />
        <div aria-hidden="true" className="lamp-bloom left-[62%] top-[16%] h-[70px] w-[70px]" />
        <div aria-hidden="true" className="lamp-bloom left-[22%] top-[34%] h-[46px] w-[46px] [animation-delay:.8s]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,4,32,.55)_0%,transparent_45%),linear-gradient(0deg,rgba(12,4,32,.5)_0%,transparent_40%)]" />
      </motion.div>
      <Image
        src={img('planta-ramo-nitido-direita.webp')}
        alt=""
        width={340}
        height={340}
        sizes="170px"
        className="pointer-events-none absolute -right-16 top-[25.5rem] z-[1] w-[170px] rotate-[8deg] opacity-85"
      />

      {/* feixes de luz saindo das luminárias */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="light-beam left-[150px] top-[7.5rem] h-[620px] w-[60px]" />
        <div className="light-beam left-[230px] top-[7rem] h-[560px] w-[34px] [animation-delay:1.5s] [animation-duration:11s]" />
      </div>

      {/* selo circular */}
      <div aria-hidden="true" className="absolute right-3 top-[30.75rem] z-[2] flex h-[84px] w-[84px] items-center justify-center rounded-full border border-[rgba(242,211,179,.45)] bg-ink/80 shadow-[0_0_24px_rgba(242,190,140,.18)]">
        <svg width="84" height="84" viewBox="0 0 84 84" className="absolute inset-0">
          <defs>
            <path id="selo-salao" d="M42 42 m-32 0 a32 32 0 1 1 64 0 a32 32 0 1 1 -64 0" />
          </defs>
          <text fill="#edcfdf" fontSize="7.4" letterSpacing="2.2" className="font-sans">
            <textPath href="#selo-salao">AGENDAMENTO ONLINE · TER A SÁB ·</textPath>
          </text>
        </svg>
        <svg width="22" height="22" viewBox="0 0 44 44" fill="none" stroke="#d391b0" strokeWidth="2" strokeLinecap="round">
          <path d="M22 36V16" />
          <path d="M22 26c-6 0-9-4-9-9 6 0 9 4 9 9Z" />
          <path d="M22 22c5 0 8-3 8-8-5 0-8 3-8 8Z" />
        </svg>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, ease }}
        className="relative z-[2] font-normal [text-shadow:0_6px_30px_rgba(12,4,32,.6)]"
      >
        <span className="block font-sans text-[26px] font-light tracking-[0.14em] text-blush">SALÃO &amp;</span>
        <span className="lit-text mt-0.5 block font-display text-[64px] font-medium leading-[0.92] tracking-[-0.03em] [text-shadow:none]">
          BOUTIQUE
        </span>
        <span className="mt-2.5 block font-sans text-[19px] font-light tracking-[0.08em] text-blush">
          DA CADEIRA À <em className="font-display text-2xl tracking-normal text-paper">sua casa.</em>
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease }}
        className="relative z-[2] mt-4 w-[196px]"
      >
        <p className="font-display text-base italic leading-[1.35] text-lilac-soft">
          &ldquo;Cabelo bonito começa na cadeira e continua em casa.&rdquo;
        </p>
        <p className="mt-4 text-[9.5px] font-medium leading-[1.9] tracking-[0.18em] text-lilac">
          CORTE <span className="text-rose">•</span> COR <span className="text-rose">•</span> SOBRANCELHAS
          <br />
          <span className="text-rose">•</span> HOME CARE
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease }}
        className="relative z-[3] mt-4 flex flex-col items-start gap-1.5"
      >
        <button
          type="button"
          onClick={onBook}
          className="glow-button inline-flex min-h-12 items-center gap-3.5 rounded-full px-[22px] text-[11px] font-semibold tracking-[0.16em] text-ink"
        >
          AGENDAR HORÁRIO <span aria-hidden="true" className="text-sm">→</span>
        </button>
        <a href="#boutique" className="inline-flex min-h-11 items-center gap-2.5 px-1 text-[11px] font-semibold tracking-[0.16em] text-blush">
          VER A BOUTIQUE <span aria-hidden="true" className="inline-block h-px w-[26px] bg-rose" />
        </a>
      </motion.div>

      <div className="relative z-[2] mt-8">
        <SectionLabel>O SALÃO</SectionLabel>
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          {mobileCards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + i * 0.12, ease }}
              className="lit-card flex min-h-[150px] flex-col gap-2 rounded-[6px] border border-rose/15 bg-linear-to-b from-plum-600/55 to-deep/75 px-2.5 py-3.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d391b0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {c.icon}
              </svg>
              <div className="font-display text-[15px] leading-[1.1] text-paper">{c.title}</div>
              <div className="mt-auto text-[10.5px] leading-snug text-lilac">{c.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
