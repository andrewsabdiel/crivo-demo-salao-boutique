'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { MobileTitle, SectionLabel, SectionLight } from '../ui/Light';
import { Reveal } from '../ui/Reveal';
import { Parallax } from '../ui/Parallax';
import { img } from '../../assets';

const testimonials = [
  {
    name: 'Juliana Paes Valente',
    procedure: 'Mechas Balayage & Corte com Helena',
    comment:
      'A Helena tem uma sensibilidade ímpar para acertar o tom das mechas sem ressecar o cabelo. Já faço com ela há 3 anos e a transição da cor continua impecável.',
    date: 'Há 2 semanas',
  },
  {
    name: 'Larissa Alencar',
    procedure: 'Alisamento Orgânico com Renata',
    comment:
      'Estava traumatizada com progressivas convencionais que ardiam o olho. O alinhamento da Renata não tem cheiro, os fios ficaram soltos com um balanço inacreditável e brilhando.',
    date: 'Há 1 mês',
  },
  {
    name: 'Patrícia Fontes',
    procedure: 'Brow Lamination & Design com Camila',
    comment:
      'A Camila reconstruiu minhas sobrancelhas. O formato ficou natural, destacou meus olhos e comprei o gel da boutique no mesmo dia para manter em casa. Praticidade pura!',
    date: 'Há 3 semanas',
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="relative z-10 -mt-11 overflow-hidden bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,#3b2350_0%,transparent_70%)] bg-deep"
    >
      <Parallax speed={12} rotate={4} className="pointer-events-none absolute -left-20 top-16 w-[26rem] opacity-80 max-lg:hidden">
        <Image src={img("planta-ramo-nitido-esquerda.webp")} alt="" width={700} height={700} className="h-auto w-full" />
      </Parallax>

      <Parallax speed={6} className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-full max-w-6xl opacity-70 max-lg:hidden">
        <Image src={img("planta-folhagem-baixa.webp")} alt="" width={1200} height={500} className="h-auto w-full" />
      </Parallax>

      <SectionLight />
      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-32 sm:px-8">
        <Reveal className="mb-8 sm:hidden">
          <SectionLabel>EXPERIÊNCIAS REAIS</SectionLabel>
          <MobileTitle first="Quem confia" second="em nós." accent="text-rose" />
          <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-lilac">
            Mais de 98% das nossas clientes retornam todo mês ou recomendam para amigas.
          </p>
        </Reveal>
        <Reveal className="mb-12 text-center max-sm:hidden">
          <div className="mb-3.5 text-xs tracking-[0.3em] text-lilac">EXPERIÊNCIAS REAIS</div>
          <h2 className="mb-4 font-display text-[clamp(28px,3.4vw,42px)] font-medium leading-[0.95] tracking-[-0.005em] text-rose">
            O QUE DIZEM QUEM CONFIA EM NÓS
          </h2>
          <p className="mx-auto max-w-lg text-[15px] leading-relaxed text-lilac-soft">
            Mais de 98% das nossas clientes retornam todo mês ou recomendam para amigas.
          </p>
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <figure className="lit-card flex h-full flex-col gap-5 rounded-[6px] border border-plum-800 bg-plum-900 p-7 shadow-[0_14px_28px_rgba(0,0,0,.35)]">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-rose text-rose" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="font-display text-[44px] leading-[0.6] text-plum-700" aria-hidden="true">
                    &ldquo;
                  </span>
                </div>
                <blockquote className="font-display text-[19px] italic leading-normal text-[#e9d3e3]">{t.comment}</blockquote>
                <figcaption className="mt-auto border-t border-plum-800 pt-4">
                  <div className="font-display text-[17px] font-semibold text-paper">{t.name}</div>
                  <div className="mt-0.5 text-xs text-rose">{t.procedure}</div>
                  <div className="mt-0.5 text-[11px] text-[#a08ca6]">{t.date}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
