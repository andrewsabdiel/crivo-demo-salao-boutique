'use client';

import React from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  /** Margem do viewport para disparar a entrada (padrão: -80px em todos os lados). */
  margin?: string;
}

/** Entrada suave (fade + deslocamento) quando o bloco aparece na tela. */
export function Reveal({ children, className, delay = 0, y = 28, x = 0, margin = '-80px' }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
