'use client';

import React from 'react';
import Image from 'next/image';
import { Parallax } from '../ui/Parallax';
import { img } from '../../assets';

const FADE =
  'linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,.4) 72%, transparent 100%)';

/**
 * Fundo contínuo do hero + serviços: a foto do salão aparece em destaque no topo e
 * escurece até se misturar com o fundo da página. Folhas desfocadas dão profundidade.
 */
export function StageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-[1000px] max-sm:hidden"
        style={{ WebkitMaskImage: FADE, maskImage: FADE }}
      >
        <Parallax speed={4} className="absolute inset-x-0 -top-[4%] h-[108%]">
          <Image
            src={img("hero-salao-natural.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="graded object-cover object-top"
          />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/25 to-ink/70" />
        {/* correção de cor: realces âmbar, sombras ameixa */}
        <div className="absolute inset-0 bg-linear-to-b from-[rgba(255,196,140,.4)] via-[rgba(186,110,143,.25)] to-transparent mix-blend-soft-light" />
      </div>

      {/* celular: sem foto de fundo (ela vai no arco do hero), só o brilho ameixa sob a luz */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_30%_at_85%_14%,#3b2350_0%,rgba(42,22,64,.65)_42%,transparent_75%),linear-gradient(180deg,#1a0d2e_0%,#0c0420_40%)] sm:hidden" />

      {/* luz principal das luminárias, do alto à direita, e feixes descendo */}
      <div className="absolute inset-x-0 top-0 h-[1100px] bg-[radial-gradient(ellipse_70%_42%_at_82%_18%,rgba(242,196,150,.22)_0%,rgba(186,110,143,.14)_32%,transparent_68%)] mix-blend-screen" />
      <div className="light-beam left-[38%] top-0 h-[900px] w-24 max-sm:hidden" />
      <div className="light-beam left-[58%] top-0 h-[760px] w-12 [animation-delay:1.5s] [animation-duration:12s] max-sm:hidden" />

      {/* folhas em primeiro plano */}
      <Parallax speed={14} rotate={2} className="absolute -right-32 -top-24 w-[30rem] opacity-80 max-sm:hidden max-lg:-right-24 max-lg:top-28 max-lg:w-56 max-lg:opacity-60">
        <Image src={img("planta-ramo-nitido-direita.webp")} alt="" width={900} height={900} sizes="34rem" className="h-auto w-full" />
      </Parallax>
      <Parallax speed={10} rotate={-3} className="absolute -left-40 top-24 w-[30rem] opacity-70 max-lg:hidden">
        <Image src={img("planta-folhas-desfocadas-esquerda.webp")} alt="" width={800} height={800} sizes="30rem" className="h-auto w-full" />
      </Parallax>
    </div>
  );
}
