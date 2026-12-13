'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, X } from 'lucide-react';
import { salonProfessionals, salonServices } from '../../data/salonData';
import { useBooking } from '../../context/BookingContext';
import { MobileTitle, SectionLabel, SectionLight } from '../ui/Light';
import { Reveal } from '../ui/Reveal';
import { Parallax } from '../ui/Parallax';
import { img } from '../../assets';

const ease = [0.22, 1, 0.36, 1] as const;

export function ProfessionalsSection() {
  const { openBooking, setSelectedTime } = useBooking();
  const [selected, setSelected] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [openCv, setOpenCv] = useState<string | null>(null);
  const prof = salonProfessionals[selected];

  const pickProfessional = (index: number) => {
    setSelected(index);
    setSlot(null);
  };

  const continueBooking = () => {
    if (!slot) return;
    openBooking(prof);
    setSelectedTime(slot);
  };

  const comboService = salonServices.find((s) => s.id === 'corte-feminino');

  return (
    <>
      {/* ---------- Profissionais (fundo rosa claro, bordas em V) ---------- */}
      <div
        className="relative z-20 -mt-11 bg-blush-deep text-ink"
        style={{ clipPath: 'polygon(0 44px, 50% 0, 100% 44px, 100% 100%, 50% calc(100% - 48px), 0 100%)' }}
      >
        <SectionLight tone="light" />
        <section id="profissionais" className="relative mx-auto max-w-7xl px-5 pb-36 pt-24 sm:px-8 sm:pb-52">
          <Reveal className="mb-8 sm:hidden">
            <SectionLabel className="text-plum-700" line="bg-plum-600">A EQUIPE</SectionLabel>
            <MobileTitle first="Nossas" second="profissionais." className="text-ink" accent="text-plum-600" />
            <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-plum-800">
              Escolha com quem você quer cuidar de si. Cada especialista tem horários próprios.
            </p>
          </Reveal>
          <Reveal className="max-sm:hidden mb-10 flex flex-wrap-reverse items-end justify-between gap-x-12 gap-y-5">
            <div className="max-w-sm">
              <div className="mb-2.5 text-[11px] tracking-[0.32em] text-plum-600">A EQUIPE</div>
              <p className="font-display text-xl italic leading-snug text-plum-900">
                Escolha com quem você quer cuidar de si. Cada especialista tem horários próprios.
              </p>
            </div>
            <h2 className="text-right font-display text-[clamp(32px,4.2vw,56px)] font-medium uppercase leading-[0.92] tracking-[-0.01em]">
              Nossas
              <br />
              profissionais
            </h2>
          </Reveal>

          {/* celular: carrossel horizontal (um card e meio à vista); a partir do sm, grade */}
          <div
            aria-label="Profissionais"
            role="group"
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {salonProfessionals.map((p, i) => {
              const active = i === selected;
              return (
                // margem só vertical: no carrossel, o card parcialmente à direita também precisa aparecer
                <Reveal key={p.id} delay={i * 0.09} margin="-80px 0px" className="w-[78%] shrink-0 snap-start sm:w-auto">

                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3, ease }}
                    className={`flex h-full flex-col overflow-hidden rounded-[3px] bg-paper shadow-[0_10px_24px_rgba(12,4,32,.15)] ${
                      active ? 'outline-2 outline-rose-deep' : ''
                    }`}
                  >
                    <div className="group/photo relative h-60 overflow-hidden">
                      <Image
                        src={p.avatarUrl}
                        alt={`Retrato de ${p.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        style={{ objectPosition: p.avatarFocus }}
                        className="object-cover transition-transform duration-700 group-hover/photo:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col items-center gap-2.5 px-5 pb-6 pt-5 text-center">
                      <h3 className="font-display text-[21px] font-bold uppercase leading-none tracking-[0.01em]">{p.name}</h3>
                      <p className="min-h-10 font-display text-[15px] italic leading-snug text-plum-700">{p.role}</p>
                      <p className="text-xs tracking-wider text-plum-600">{p.experience} de experiência</p>

                      {/* currículo */}
                      <div className="mt-1 w-full border-y border-plum-700/20 text-left">
                        <button
                          type="button"
                          aria-expanded={openCv === p.id}
                          aria-controls={`cv-${p.id}`}
                          onClick={() => setOpenCv(openCv === p.id ? null : p.id)}
                          className="flex min-h-11 w-full items-center justify-between gap-3 text-sm font-medium text-ink"
                        >
                          Formação
                          <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-blush text-plum-800">
                            {openCv === p.id ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {openCv === p.id && (
                            <motion.div
                              id={`cv-${p.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease }}
                              className="overflow-hidden"
                            >
                              <ul className="mb-3 list-disc space-y-2 pl-5 pt-1 text-[13px] leading-snug text-plum-800 marker:text-rose-deep">
                                {p.education.map((e) => (
                                  <li key={e}>{e}</li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <a
                        href="#agendar"
                        onClick={() => pickProfessional(i)}
                        className={`mt-auto inline-flex min-h-11 items-center rounded-[4px] px-6 text-[13px] font-semibold transition-colors ${
                          active ? 'bg-rose-deep text-ink' : 'bg-ink text-paper hover:bg-plum-700'
                        }`}
                      >
                        Agendar com {p.name.split(' ')[0]}
                      </a>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>

          {/* banners */}
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-5">
            <Reveal>
              <div className="relative flex min-h-56 items-center overflow-hidden rounded-[3px] bg-ink">
                <Image src={img("banner-corte-escova-natural.webp")} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="graded object-cover object-right" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent max-sm:from-black/80 max-sm:via-black/60" />
                <div className="relative max-w-full p-6 text-paper sm:max-w-[60%] sm:p-8">
                  <h3 className="font-display text-2xl font-semibold leading-tight">Corte + Escova</h3>
                  <p className="mb-5 mt-2.5 text-[13px] leading-relaxed text-lilac-soft">
                    Corte Feminino &amp; Visagismo e Escova Modelada no mesmo horário. R$ 180 + R$ 90.
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking(salonProfessionals[0], comboService?.id)}
                    className="inline-flex min-h-11 items-center rounded-[4px] bg-rose-deep px-6 text-[13px] font-semibold text-ink transition-colors hover:bg-rose"
                  >
                    Agendar combo
                  </button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative flex min-h-56 items-center overflow-hidden rounded-[3px] bg-ink">
                <Image src={img("banner-kit-home-care-natural.webp")} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="graded object-cover object-right" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent max-sm:from-black/80 max-sm:via-black/60" />
                <div className="relative max-w-full p-6 text-paper sm:max-w-[60%] sm:p-8">
                  <h3 className="font-display text-2xl font-semibold leading-tight">Kit Cronograma Home Care</h3>
                  <p className="mb-5 mt-2.5 text-[13px] leading-relaxed text-lilac-soft">
                    3 passos para manter o resultado da cadeira em casa. R$ 389,00.
                  </p>
                  <a
                    href="#boutique"
                    className="inline-flex min-h-11 items-center rounded-[4px] bg-rose-deep px-6 text-[13px] font-semibold text-ink transition-colors hover:bg-rose"
                  >
                    Ver na boutique
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      {/* ---------- Agendamento ---------- */}
      <section
        id="agendar"
        className="relative -mt-12 overflow-hidden bg-linear-to-b from-plum-700 to-plum-900 pb-24 pt-28"
      >
        <Parallax speed={10} rotate={-4} className="pointer-events-none absolute -left-24 top-10 w-80 opacity-60 max-lg:hidden">
          <Image src={img("planta-folhas-desfocadas-esquerda.webp")} alt="" width={600} height={600} className="h-auto w-full" />
        </Parallax>
        <Parallax speed={12} rotate={5} className="pointer-events-none absolute -right-20 top-24 w-96 opacity-70 max-lg:hidden">
          <Image src={img("planta-ramo-nitido-direita.webp")} alt="" width={700} height={700} className="h-auto w-full" />
        </Parallax>

        <SectionLight />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mb-8 sm:hidden">
            <SectionLabel>AGENDAMENTO</SectionLabel>
            <MobileTitle first="Agende seu" second="horário." />
            <ol className="mt-5 grid grid-cols-3 gap-3 border-t border-blush/20 pt-4">
              {[
                ['01', 'PROFISSIONAL', 'Quem vai te atender.'],
                ['02', 'HORÁRIO', 'O melhor momento.'],
                ['03', 'CONFIRMAR', 'Pronto, é só ir.'],
              ].map(([n, t, d]) => (
                <li key={n} className="flex flex-col gap-1">
                  <span className="font-display text-[30px] leading-none text-rose">{n}</span>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-paper">{t}</span>
                  <span className="text-[11px] leading-snug text-lilac">{d}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 max-sm:hidden">
            <h2 className="font-display text-[clamp(32px,4.2vw,56px)] font-normal uppercase leading-[0.92] tracking-[-0.01em] text-paper">
              Agende
              <br />
              seu horário
            </h2>
            <p className="max-w-xs text-right font-display text-xl italic leading-snug text-blush">
              Escolha a profissional, o dia e confirme em poucos cliques.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-stretch gap-5">
            <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-3.5 lit-paper rounded-[6px] bg-paper p-7 text-ink">
              <div className="text-xs tracking-[0.18em] text-plum-600">PROFISSIONAL</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={prof.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-1 flex-col gap-3.5"
                >
                  <div className="font-display text-2xl font-bold leading-tight">{prof.name}</div>
                  <div className="text-sm leading-snug text-plum-700">{prof.role}</div>
                  <ul className="mt-1 flex flex-col gap-1.5">
                    {prof.specialties.map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-[13px] text-plum-900">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-deep" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-2 text-xs tracking-wider text-plum-600">{prof.experience} de experiência</div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* foto: no celular repetiria a que já está no card da profissional, logo acima */}
            <div className="relative hidden min-h-80 min-w-0 flex-[1.1_1_300px] overflow-hidden rounded-[3px] shadow-[0_18px_36px_rgba(0,0,0,.4)] sm:block">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={prof.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="absolute inset-0"
                >
                  <Image src={prof.avatarUrl} alt={`Retrato de ${prof.name}`} fill sizes="(max-width: 768px) 100vw, 34vw" style={{ objectPosition: prof.avatarFocus }} className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 lit-paper rounded-[6px] bg-paper p-7 text-ink">
              <div className="text-xs tracking-[0.18em] text-plum-600">HORÁRIOS DISPONÍVEIS</div>
              <div className="font-display text-xl font-bold leading-tight">Escolha um horário</div>
              <div className="grid grid-cols-3 gap-2.5">
                {prof.timeSlots.map((t) => {
                  const on = slot === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSlot(t)}
                      className={`min-h-11 rounded-[4px] border text-sm font-semibold transition-colors ${
                        on ? 'border-ink bg-ink text-paper' : 'border-mauve text-ink hover:border-ink'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={!slot}
                onClick={continueBooking}
                className="mt-auto min-h-12 rounded-[4px] bg-ink text-sm font-semibold text-paper transition-colors enabled:hover:bg-plum-700 disabled:bg-[#d9bfd0] disabled:text-plum-800"
              >
                Continuar agendamento
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
