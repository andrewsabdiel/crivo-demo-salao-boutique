'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { linkCrivo } from '../../../crivo/site';
import { ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { SectionLabel } from '../ui/Light';
import { Reveal } from '../ui/Reveal';

/** Fecho da demonstração: chama para uma conversa com a Crivo, no estilo do salão. */
export function CrivoClosing() {
  const { clearCart } = useCart();

  return (
    <section aria-labelledby="crivo-closing-title" className="relative bg-ink px-5 pb-16 pt-4 sm:px-8">
      <Reveal className="lit-card relative mx-auto max-w-7xl overflow-hidden rounded-[6px] border border-plum-800 bg-linear-to-br from-plum-900 via-deep to-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose/10 blur-3xl"
        />
        <div className="relative px-6 py-9 sm:px-10 sm:py-12">
          <p className="flex items-center gap-2.5">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/assets/crivo-mark-small.webp`}
              alt=""
              width={40}
              height={40}
              className="h-9 w-auto"
            />
            <strong className="flex flex-col font-sans text-[22px] font-bold leading-none tracking-[-0.03em] text-paper">
              Crivo
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-rose">studio</span>
            </strong>
          </p>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <div className="max-w-xl">
              <SectionLabel className="text-rose sm:hidden">QUER ALGO PARECIDO?</SectionLabel>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.32em] text-rose max-sm:hidden">QUER ALGO PARECIDO?</p>
              <h2
                id="crivo-closing-title"
                className="max-sm:mt-3.5 font-display text-[clamp(30px,4.2vw,52px)] font-medium uppercase leading-[0.95] tracking-[-0.01em] text-paper"
              >
                Quando começa o seu próximo projeto?
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-lilac">
                Uma página sob medida para mostrar seus serviços, receber agendamentos e vender seus produtos, do jeito que o seu negócio trabalha.
              </p>
            </div>
            <Link
              href={linkCrivo('agendar')}
              prefetch={false}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-[4px] bg-rose px-7 text-sm font-semibold text-ink transition-colors hover:bg-blush"
            >
              Conversar com a Crivo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-plum-700 pt-6 text-xs text-lilac">
            <p className="max-w-sm leading-relaxed">
              Salão fictício · Dados de exemplo. Os agendamentos e a sacola são só de demonstração.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <button type="button" onClick={clearCart} className="inline-flex min-h-11 items-center gap-2 hover:text-paper">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reiniciar exemplo
              </button>
              <Link href={linkCrivo('projetos')} prefetch={false} className="inline-flex min-h-11 items-center gap-2 hover:text-paper">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Ver outros projetos
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
