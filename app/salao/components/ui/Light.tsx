import React from 'react';

/** Luz principal de uma seção (do alto à direita) com um feixe opcional. Puramente decorativa. */
export function SectionLight({ tone = 'dark', beam = true }: { tone?: 'dark' | 'light'; beam?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className={tone === 'light' ? 'key-light key-light--soft' : 'key-light'} />
      {beam && tone === 'dark' && <div className="light-beam -top-10 right-[22%] h-[44rem] w-16" />}
    </div>
  );
}

/** Rótulo de seção no estilo "NOME ——→". */
export function SectionLabel({ children, className = 'text-blush', line = 'bg-rose' }: { children: React.ReactNode; className?: string; line?: string }) {
  return (
    <div className={`flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] ${className}`}>
      {children}
      <span aria-hidden="true" className="flex items-center">
        <span className={`h-px w-9 ${line}`} />
        <span className={`h-0 w-0 border-y-[3px] border-l-[5px] border-y-transparent ${line === 'bg-rose' ? 'border-l-rose' : 'border-l-plum-600'}`} />
      </span>
    </div>
  );
}

/** Título de seção do celular: serifa, com a segunda linha em itálico. */
export function MobileTitle({ first, second, className = 'text-paper', accent = 'text-blush-deep' }: { first: string; second: string; className?: string; accent?: string }) {
  return (
    <h2 className={`mt-3.5 font-display text-[38px] font-normal leading-none tracking-[-0.01em] ${className}`}>
      {first}
      <br />
      <em className={accent}>{second}</em>
    </h2>
  );
}
