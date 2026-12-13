'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import DemoBar from '../../../crivo/DemoBar';
import { useCart } from '../../context/CartContext';
import { useBooking } from '../../context/BookingContext';

const links = [
  { id: 'topo', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'profissionais', label: 'Profissionais' },
  { id: 'agendar', label: 'Agendamento' },
  { id: 'boutique', label: 'Boutique' },
  { id: 'contato', label: 'Contato' },
];

/** Descobre qual seção está na tela (scrollspy) para destacar o link certo. */
function useActiveSection() {
  const [active, setActive] = useState('topo');

  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.4;
      let current = 'topo';
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= probe) current = l.id;
      }
      // fim da página: o rodapé (contato) sempre vence
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contato';
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return active;
}

export function Navbar() {
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const pillsRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // mantém a pill ativa centralizada na fileira do celular
  useEffect(() => {
    const row = pillsRef.current;
    const pill = pillRefs.current[active];
    if (!row || !pill) return;
    const left = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
    row.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  return (
    <>
      <DemoBar background="var(--color-rose-deep)" color="var(--color-ink)" />

      <header
        className={`fixed inset-x-0 z-40 border-b transition-[top,background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'top-0 border-white/10 bg-ink/85 backdrop-blur-md'
            : 'top-15 border-rose/20 bg-linear-to-b from-ink/60 to-transparent xl:from-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-1.5 sm:px-8 sm:py-3 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:py-4">
          {/* links no desktop, com destaque da seção atual */}
          <nav aria-label="Principal" className="hidden items-center gap-x-1 whitespace-nowrap text-[13px] xl:flex">
            {links.map((l) => {
              const on = active === l.id;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={on ? 'true' : undefined}
                  className={`relative px-3 py-2 transition-colors hover:text-rose ${on ? 'text-paper' : 'text-mist'}`}
                >
                  {l.label}
                  {on && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-rose"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <a href="#topo" className="text-left leading-none xl:text-center">
            <span className="block font-display text-[22px] italic text-paper sm:text-[28px]">Salão &amp; Boutique</span>
            <span className="mt-1 hidden whitespace-nowrap text-[8px] sm:block tracking-[0.18em] text-rose min-[400px]:text-[9px] sm:text-[10px] sm:tracking-[0.28em]">
              UM PROJETO DA CRIVO STUDIOS
            </span>
          </a>

          <div className="flex items-center justify-end gap-2 sm:gap-5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-[4px] text-mist transition-colors hover:bg-white/10"
              aria-label={`Abrir sacola, ${totalItems} itens`}
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                    className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-[3px] bg-rose px-1 text-[11px] font-semibold text-ink"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-blush/55 px-3.5 text-[10px] font-semibold tracking-[0.16em] text-paper transition-colors hover:bg-white/10 sm:min-h-11 sm:rounded-[4px] sm:border-0 sm:bg-rose-deep sm:px-6 sm:text-[13px] sm:tracking-normal sm:text-ink sm:hover:bg-rose"
            >
              <span className="sm:hidden">AGENDAR</span>
              <span className="max-sm:hidden">Agendar</span>
              <span aria-hidden="true" className="sm:hidden">→</span>
            </button>
          </div>
        </div>

        {/* celular e tablet: todas as seções sempre à mostra, em pills */}
        <nav aria-label="Seções" className="xl:hidden">
          <div
            ref={pillsRef}
            className="flex gap-5 overflow-x-auto px-5 pb-1 sm:gap-2 [scrollbar-width:none] sm:pb-3 sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {links.map((l) => {
              const on = active === l.id;
              return (
                <a
                  key={l.id}
                  ref={(el) => {
                    pillRefs.current[l.id] = el;
                  }}
                  href={`#${l.id}`}
                  aria-current={on ? 'true' : undefined}
                  className={`flex min-h-10 shrink-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors sm:min-h-11 sm:flex-row sm:rounded-[4px] sm:border sm:px-4 sm:text-[13px] sm:normal-case sm:tracking-normal ${
                    on
                      ? 'text-paper sm:border-rose sm:bg-rose sm:text-ink'
                      : 'text-lilac sm:border-blush/35 sm:bg-ink/40 sm:text-mist sm:backdrop-blur-sm sm:hover:border-blush'
                  }`}
                >
                  {l.label}
                  {/* celular: ponto rosa sob a seção ativa */}
                  <span aria-hidden="true" className={`h-1 w-1 rounded-full sm:hidden ${on ? 'bg-rose' : 'bg-transparent'}`} />
                </a>
              );
            })}
          </div>
        </nav>

        {/* progresso de leitura da página */}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-rose"
        />
      </header>
    </>
  );
}
