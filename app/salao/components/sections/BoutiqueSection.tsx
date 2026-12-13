'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, MapPin, Play } from 'lucide-react';
import { salonProducts } from '../../data/salonData';
import { Product, ProductCategory } from '../../types/salon';
import { useCart } from '../../context/CartContext';
import { MobileTitle, SectionLabel, SectionLight } from '../ui/Light';
import { Reveal } from '../ui/Reveal';
import { Parallax } from '../ui/Parallax';
import { img } from '../../assets';

const categories: ('Todos' | ProductCategory)[] = ['Todos', 'Pós-Química', 'Finalizadores', 'Kits Exclusivos'];

const circleBadge: Record<string, string> = {
  'oleo-reparador-argan': 'Hit!',
  'oleo-noturno-nutri-seda': 'Novo',
};

const ease = [0.22, 1, 0.36, 1] as const;

export function BoutiqueSection() {
  const { addToCart } = useCart();
  const [active, setActive] = useState<'Todos' | ProductCategory>('Todos');
  const [addedId, setAddedId] = useState<string | null>(null);

  const filtered = active === 'Todos' ? salonProducts : salonProducts.filter((p) => p.category === active);
  const featured = salonProducts[0];

  const handleAdd = (product: Product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId((cur) => (cur === product.id ? null : cur)), 1800);
  };

  return (
    <>
      {/* ---------- Boutique: imagem grande (altura da tela) ---------- */}
      <section
        id="boutique"
        className="relative isolate flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-plum-900 via-deep via-40% to-ink"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 10rem)' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_75%_at_6%_0%,#5d3c64_0%,transparent_65%),radial-gradient(ellipse_45%_65%_at_75%_55%,#3b2350_0%,transparent_72%)]" />
          <SectionLight />
          <Parallax speed={9} rotate={3} className="absolute -left-28 -top-10 w-[26rem] opacity-70">
            <Image src={img("planta-folhas-desfocadas-esquerda.webp")} alt="" width={700} height={700} className="h-auto w-full" />
          </Parallax>
          <Parallax speed={12} rotate={4} className="absolute -bottom-16 -right-28 w-[26rem] opacity-60 max-lg:hidden">
            <Image src={img("planta-folhas-desfocadas-direita.webp")} alt="" width={700} height={700} className="h-auto w-full" />
          </Parallax>
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 sm:px-8">
          <div className="flex flex-1 flex-wrap items-center gap-x-12 gap-y-10 pb-6 pt-20">
            <Reveal className="max-w-md flex-1 basis-80">
              <SectionLabel className="mb-1 text-blush sm:hidden">BOUTIQUE HOME CARE</SectionLabel>
              <MobileTitle first="O resultado do salão," second="na sua casa." className="mb-5 text-paper sm:hidden" />
              <div className="mb-4 text-xs tracking-[0.3em] text-lilac max-sm:hidden">BOUTIQUE HOME CARE</div>
              <h2 className="mb-5 font-display max-sm:hidden text-[clamp(32px,3.8vw,52px)] font-bold leading-[0.95] tracking-[-0.005em] text-paper">
                O RESULTADO
                <br />
                DO SALÃO,
                <br />
                NA SUA CASA
              </h2>
              <p className="mb-8 text-[15px] leading-relaxed text-lilac-soft">
                A mesma linha que usamos nos atendimentos, escolhida pelas nossas profissionais para manter o resultado da cadeira por muito mais tempo.
              </p>
              <a
                href="#produtos"
                className="inline-flex min-h-12 items-center rounded-[4px] bg-rose px-8 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-blush"
              >
                Ver os produtos
              </a>
            </Reveal>

            <Reveal delay={0.12} x={30} className="relative min-w-0 flex-[1.3_1_460px]">
              <div className="relative aspect-[6/5] overflow-hidden rounded-[6px] border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,.55)]">
                <Image
                  src={img("boutique-destaque-natural.webp")}
                  alt="Sérum, máscara e creme da linha home care sobre tecido"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="graded object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute left-6 top-5 font-display leading-tight text-paper drop-shadow">
                  <div className="text-base tracking-wide">{featured.name}</div>
                  <div className="mt-1 text-[15px] text-rose">R$ {featured.price},00</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-9 text-[13px] text-lilac-soft">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-rose" aria-hidden="true" />
              <span className="leading-snug">
                Retire no salão
                <br />
                [CIDADE, BAIRRO]
              </span>
            </div>
            <a href="#produtos" className="inline-flex min-h-11 items-center gap-3 text-mist">
              <span className="text-right leading-snug">
                Ver como
                <br />
                usar os produtos
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-rose">
                <Play className="h-3.5 w-3.5 fill-rose text-rose" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Produtos ---------- */}
      <div id="produtos" className="relative isolate mx-auto w-full max-w-7xl px-5 pb-32 sm:px-8">
        <Parallax speed={10} rotate={4} className="pointer-events-none absolute -right-40 bottom-0 -z-10 w-[30rem] opacity-60 max-lg:hidden">
          <Image src={img("planta-canto-inferior.webp")} alt="" width={700} height={700} className="h-auto w-full" />
        </Parallax>
        <Parallax speed={9} rotate={-4} className="pointer-events-none absolute -left-44 bottom-24 -z-10 w-[26rem] opacity-70 max-lg:hidden">
          <Image src={img("planta-samambaia.webp")} alt="" width={700} height={700} className="h-auto w-full" />
        </Parallax>

        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] items-end gap-8 pb-10 pt-20">
          <div className="text-[13px] text-lilac">
            <div className="mb-3 text-xs tracking-wider">Filtrar por:</div>
            <div role="tablist" aria-label="Categorias de produtos" className="flex flex-wrap items-start gap-x-4 gap-y-1 sm:flex-col sm:gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active === cat}
                  onClick={() => setActive(cat)}
                  className={`flex min-h-8 items-center gap-2 text-sm transition-colors hover:text-rose ${
                    active === cat ? 'text-rose underline underline-offset-4' : 'text-lilac'
                  }`}
                >
                  <span className={`h-[5px] w-[5px] rounded-full ${active === cat ? 'bg-rose' : 'bg-transparent'}`} />
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="max-sm:order-first sm:hidden">
            <SectionLabel>VITRINE</SectionLabel>
            <MobileTitle first="Produtos" second="favoritos." accent="text-rose" />
          </div>
          <div className="text-center max-sm:hidden">
            <div className="mb-3.5 text-xs tracking-[0.3em] text-lilac">BOUTIQUE HOME CARE</div>
            <h2 className="font-display text-[clamp(30px,3.4vw,46px)] font-bold leading-[0.95] text-rose">
              PRODUTOS
              <br />
              FAVORITOS
            </h2>
          </div>
          <div className="flex items-start justify-end gap-3 text-xs leading-relaxed text-rose">
            <Clock className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
            <span className="max-w-[14rem]">Retire no salão: pedidos feitos até as 18h ficam prontos no mesmo dia.</span>
          </div>
        </Reveal>

        {/* celular: duas colunas, para a vitrine não virar uma fila de cards de tela cheia */}
        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const added = addedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.55, delay: (i % 4) * 0.07, ease }}
                  className="lit-card group relative flex flex-col rounded-[6px] border-t border-transparent bg-deep p-3 shadow-[0_14px_28px_rgba(0,0,0,.35)] sm:min-h-[340px] sm:p-5 transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:bg-rose hover:shadow-[0_24px_40px_rgba(0,0,0,.5)] focus-within:bg-rose"
                >
                  {circleBadge[product.id] && (
                    <span className="absolute -left-1.5 -top-2.5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-rose bg-ink font-display text-[11px] text-rose sm:-left-2 sm:-top-3 sm:h-[46px] sm:w-[46px] sm:text-xs">
                      {circleBadge[product.id]}
                    </span>
                  )}

                  <div className="relative h-32 sm:h-44">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 768px) 60vw, 250px"
                      className="object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="pointer-events-none absolute inset-x-5 top-12 hidden rounded-[3px] sm:block bg-ink/85 p-3 text-[11px] leading-snug text-[#f5e3ee] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <strong className="text-white">Destaques:</strong> {product.benefits.join(' · ')}
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-3">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-mist transition-colors group-hover:text-ink">R$ {product.price},00</span>
                      <span className="text-[#a08ca6] transition-colors group-hover:text-ink">{product.volume}</span>
                    </div>
                    {/* celular: nome em cima, botão embaixo (lado a lado não cabe em meia tela) */}
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
                      <h3 className="font-display text-[14px] font-semibold leading-tight sm:text-[15px] text-white transition-colors group-hover:text-ink">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        aria-label={`Adicionar ${product.name} à sacola`}
                        className={`flex min-h-11 w-full min-w-14 shrink-0 items-center justify-center rounded-[3px] px-3.5 sm:w-auto text-[13px] font-semibold text-ink transition-colors group-hover:bg-ink group-hover:text-paper ${
                          added ? 'bg-[#ebc3d8]' : 'bg-rose'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={added ? 'ok' : 'add'}
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center"
                          >
                            {added ? <Check className="h-4 w-4" /> : 'Add'}
                          </motion.span>
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
