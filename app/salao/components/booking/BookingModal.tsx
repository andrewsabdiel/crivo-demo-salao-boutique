'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useDialogFocus } from '../ui/useDialogFocus';
import {
  X,
  Clock,
  Check,
  Calendar as CalendarIcon,
  User,
  Phone,
  Sparkles,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { salonProfessionals } from '../../data/salonData';

const ease = [0.22, 1, 0.36, 1] as const;

const fieldClass =
  'min-h-12 w-full rounded-[4px] border border-mauve bg-white px-4 text-sm text-ink placeholder:text-plum-600/70 focus:outline-2 focus:outline-rose-deep focus:outline-offset-1';

const formatHoursMinutes = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
};

const formatDate = (iso: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

export function BookingModal() {
  const {
    isOpen,
    closeBooking,
    selectedProfessional,
    setSelectedProfessional,
    availableServicesForCurrentProf,
    selectedServices,
    toggleService,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    clientName,
    setClientName,
    clientPhone,
    setClientPhone,
    clientNotes,
    setClientNotes,
    totalDurationMinutes,
    totalEstimatedPrice,
    resetBooking,
  } = useBooking();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [whatsAppLink, setWhatsAppLink] = useState('');

  const handleClose = () => {
    closeBooking();
    setTimeout(() => {
      setStep(1);
      setConfirmed(false);
      setError('');
    }, 250);
  };

  // Focus moves into the dialog, Tab stays inside it, Escape closes it and focus returns.
  const dialogRef = useDialogFocus<HTMLDivElement>(isOpen && !!selectedProfessional, handleClose);

  const handleFinishBooking = () => {
    if (!selectedProfessional) return;
    if (!clientName.trim() || !clientPhone.trim() || !selectedTime) {
      setError('Preencha seu nome e WhatsApp, e selecione um horário.');
      return;
    }
    setError('');

    // Plain text, encoded once: names or notes with "&" or "#" must not cut the message short.
    const servicesListText = selectedServices.map((s) => `• ${s.title} (R$ ${s.price})`).join('\n');
    const message = [
      '*Novo Agendamento - Salão & Boutique*',
      '',
      `*Profissional:* ${selectedProfessional.name}`,
      `*Data:* ${formatDate(selectedDate)}`,
      `*Horário:* ${selectedTime}`,
      `*Duração Estimada:* ${formatHoursMinutes(totalDurationMinutes)}`,
      `*Total Estimado:* R$ ${totalEstimatedPrice}`,
      '',
      '*Serviços Selecionados:*',
      servicesListText,
      '',
      `*Cliente:* ${clientName}`,
      `*WhatsApp:* ${clientPhone}`,
      ...(clientNotes ? [`*Observações:* ${clientNotes}`] : []),
    ].join('\n');

    setWhatsAppLink(`https://wa.me/5548999999999?text=${encodeURIComponent(message)}`);
    setConfirmed(true);
  };

  const stepLabels = ['Procedimentos', 'Data e horário', 'Seus dados'];

  return (
    <AnimatePresence>
      {isOpen && selectedProfessional && (
        <motion.div
          key="booking"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={handleClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[6px] bg-paper text-ink shadow-[0_40px_90px_rgba(0,0,0,.6)]"
          >
            {/* Cabeçalho */}
            <div className="flex items-start justify-between gap-3 border-b border-blush-deep px-5 pb-4 pt-5 sm:gap-4 sm:px-9 sm:pb-5 sm:pt-6">
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-rose-deep sm:h-16 sm:w-16">
                  <Image src={selectedProfessional.avatarUrl} alt={selectedProfessional.name} fill sizes="64px" style={{ objectPosition: selectedProfessional.avatarFocus }} className="object-cover" />
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] tracking-[0.3em] text-plum-600">AGENDAMENTO ONLINE</div>
                  <h2 id="booking-title" className="font-display text-xl font-semibold leading-tight sm:text-[28px]">
                    {selectedProfessional.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-plum-700">{selectedProfessional.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar agendamento"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-mauve transition-colors hover:bg-blush"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Etapas */}
            {!confirmed && (
              <ol className="flex items-center gap-3 px-5 pt-4 sm:px-9 sm:pt-5">
                {stepLabels.map((label, i) => {
                  const n = (i + 1) as 1 | 2 | 3;
                  const done = n < step;
                  const current = n === step;
                  return (
                    <li key={label} className={`flex items-center gap-2.5 ${i < 2 ? 'flex-1' : ''}`}>
                      <span
                        className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                          done || current ? 'bg-ink text-paper' : 'bg-[#e1bbd0] text-plum-700'
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : n}
                      </span>
                      <span className={`hidden whitespace-nowrap text-[13px] sm:inline ${current ? 'font-semibold' : 'text-plum-700'}`}>
                        {label}
                      </span>
                      {i < 2 && <span className={`h-px flex-1 ${done ? 'bg-ink' : 'bg-[#c792ae]'}`} />}
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Conteúdo */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-9 sm:py-6">
              <AnimatePresence mode="wait" initial={false}>
                {confirmed ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease }}
                    className="flex flex-col items-center gap-4 px-2 py-6 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }}
                      className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-ink"
                    >
                      <Check className="h-9 w-9 text-rose" strokeWidth={2.4} />
                    </motion.span>
                    <h3 className="font-display text-3xl font-semibold">Pré-agendamento registrado!</h3>
                    <p className="max-w-md text-[15px] leading-relaxed text-plum-700">
                      <strong className="text-ink">{clientName}</strong>, seu horário com{' '}
                      <strong className="text-ink">{selectedProfessional.name}</strong> no dia{' '}
                      <strong className="text-ink">{formatDate(selectedDate)}</strong> às{' '}
                      <strong className="text-ink">{selectedTime}</strong> foi pré-reservado.
                    </p>

                    <div className="w-full max-w-md space-y-2 rounded-[4px] bg-blush p-4 text-left text-xs">
                      <p className="mb-1 text-sm font-semibold">Resumo dos procedimentos</p>
                      {selectedServices.map((s) => (
                        <div key={s.id} className="flex justify-between gap-3 text-plum-900">
                          <span>• {s.title}</span>
                          <span className="font-medium">R$ {s.price}</span>
                        </div>
                      ))}
                      <div className="flex justify-between border-t border-[#c792ae] pt-2 text-sm font-bold">
                        <span>Total estimado ({formatHoursMinutes(totalDurationMinutes)})</span>
                        <span>R$ {totalEstimatedPrice}</span>
                      </div>
                    </div>

                    <div className="flex w-full flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => window.open(whatsAppLink, '_blank', 'noopener,noreferrer')}
                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#25d366] px-6 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-[#3ee27b] sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Enviar confirmação no WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetBooking();
                          handleClose();
                        }}
                        className="min-h-12 w-full rounded-[4px] border border-plum-600 px-6 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-blush sm:w-auto"
                      >
                        Fechar
                      </button>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease }}
                    className="space-y-4"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="text-sm text-plum-700">Selecione um ou mais procedimentos de {selectedProfessional.name.split(' ')[0]}.</p>
                      <select
                        aria-label="Trocar profissional"
                        value={selectedProfessional.id}
                        onChange={(e) => {
                          const prof = salonProfessionals.find((p) => p.id === e.target.value);
                          if (prof) setSelectedProfessional(prof);
                        }}
                        className="min-h-11 rounded-[3px] border border-mauve bg-white px-3 text-xs text-ink focus:outline-2 focus:outline-rose-deep"
                      >
                        {salonProfessionals.map((p) => (
                          <option key={p.id} value={p.id}>
                            Trocar para {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2.5">
                      {availableServicesForCurrentProf.map((service) => {
                        const checked = selectedServices.some((s) => s.id === service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleService(service)}
                            className={`flex w-full items-start gap-4 rounded-[4px] border-[1.5px] p-4 text-left transition-colors ${
                              checked ? 'border-rose-deep bg-blush' : 'border-[#e1bbd0] bg-white hover:border-rose-deep'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[3px] border-[1.5px] border-plum-600 transition-colors ${
                                checked ? 'bg-ink' : 'bg-transparent'
                              }`}
                            >
                              <Check className={`h-3.5 w-3.5 text-paper transition-opacity ${checked ? 'opacity-100' : 'opacity-0'}`} strokeWidth={3} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-2 text-sm font-semibold leading-snug">
                                {service.title}
                                {service.popular && (
                                  <span className="rounded-[3px] bg-ink px-1.5 py-0.5 text-[10px] font-medium text-paper">Destaque</span>
                                )}
                              </span>
                              <span className="mt-1 block text-xs leading-relaxed text-plum-700">{service.description}</span>
                              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-plum-600">
                                <Clock className="h-3 w-3" /> {service.durationMinutes} min
                              </span>
                            </span>
                            <span className="whitespace-nowrap font-display text-lg font-semibold italic text-plum-600">R$ {service.price}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedServices.length === 0 && (
                      <div className="flex items-center gap-2 rounded-[4px] bg-blush p-3 text-xs text-plum-900">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        Selecione ao menos um procedimento para continuar.
                      </div>
                    )}
                  </motion.div>
                ) : step === 2 ? (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold">Quando você quer ser atendida?</h3>
                      <p className="mt-1 text-xs text-plum-700">
                        {selectedProfessional.name.split(' ')[0]} atende: <span className="font-medium text-ink">{selectedProfessional.availableDays.join(', ')}</span>
                      </p>
                    </div>

                    <label className="block space-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-plum-700">Data</span>
                      <span className="relative block">
                        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className={fieldClass} />
                        <CalendarIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-600" />
                      </span>
                    </label>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-plum-700">
                        Horários disponíveis
                      </span>
                      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                        {selectedProfessional.timeSlots.map((time) => {
                          const on = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              aria-pressed={on}
                              onClick={() => setSelectedTime(time)}
                              className={`min-h-11 rounded-[4px] border-[1.5px] text-sm font-semibold transition-colors ${
                                on ? 'border-ink bg-ink text-paper' : 'border-mauve hover:border-ink'
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-[4px] bg-blush p-3.5 text-xs text-plum-900">
                      <Sparkles className="h-4 w-4 shrink-0 text-plum-600" />
                      Tempo total estimado: <strong>{formatHoursMinutes(totalDurationMinutes)}</strong>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="s3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease }}
                    className="flex flex-wrap gap-7"
                  >
                    <div className="min-w-0 flex-[1_1_320px] space-y-4">
                      <div>
                        <h3 className="font-display text-xl font-semibold">Seus dados para contato</h3>
                        <p className="mt-1 text-xs text-plum-700">Usamos seu WhatsApp só para lembretes e para confirmar a reserva.</p>
                      </div>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold tracking-wider text-plum-700">NOME COMPLETO *</span>
                        <span className="relative block">
                          <input type="text" placeholder="Como podemos te chamar?" value={clientName} onChange={(e) => setClientName(e.target.value)} className={fieldClass} />
                          <User className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-600" />
                        </span>
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold tracking-wider text-plum-700">WHATSAPP (COM DDD) *</span>
                        <span className="relative block">
                          <input type="tel" placeholder="(00) 00000-0000" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} className={fieldClass} />
                          <Phone className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-600" />
                        </span>
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold tracking-wider text-plum-700">OBSERVAÇÕES (OPCIONAL)</span>
                        <textarea
                          rows={2}
                          placeholder="Ex.: couro cabeludo sensível, quero manter o comprimento..."
                          value={clientNotes}
                          onChange={(e) => setClientNotes(e.target.value)}
                          className={`${fieldClass} py-3`}
                        />
                      </label>
                      {error && (
                        <p role="alert" className="flex items-center gap-2 rounded-[4px] bg-blush p-3 text-xs font-medium text-plum-900">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {error}
                        </p>
                      )}
                    </div>

                    <aside className="flex-[1_1_240px] space-y-3 self-start rounded-[6px] bg-blush p-6">
                      <div className="text-xs tracking-[0.18em] text-plum-600">RESUMO</div>
                      {selectedServices.map((s) => (
                        <div key={s.id} className="flex justify-between gap-3 text-[13px] leading-snug">
                          <span>{s.title}</span>
                          <span className="whitespace-nowrap font-semibold">R$ {s.price}</span>
                        </div>
                      ))}
                      <div className="my-1 h-px bg-[#c792ae]" />
                      <div className="text-[13px] leading-relaxed text-plum-900">
                        Com <strong>{selectedProfessional.name}</strong>
                        <br />
                        {formatDate(selectedDate)} às <strong>{selectedTime}</strong>
                      </div>
                      <div className="flex items-baseline justify-between pt-1">
                        <span className="text-[13px]">Total</span>
                        <span className="font-display text-2xl font-semibold">R$ {totalEstimatedPrice}</span>
                      </div>
                    </aside>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Rodapé */}
            {!confirmed && (
              <div className="flex items-center justify-between gap-3 border-t border-blush-deep bg-paper px-5 py-3 sm:gap-4 sm:px-9 sm:py-4">
                <div>
                  <div className="text-xs tracking-wider text-plum-700">
                    {selectedServices.length} {selectedServices.length === 1 ? 'procedimento' : 'procedimentos'} · {formatHoursMinutes(totalDurationMinutes)}
                  </div>
                  <div className="font-display text-2xl font-semibold leading-tight">R$ {totalEstimatedPrice}</div>
                </div>
                <div className="flex gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                      className="min-h-12 rounded-[4px] border-[1.5px] border-plum-600 px-6 text-sm font-semibold transition-colors hover:bg-blush"
                    >
                      Voltar
                    </button>
                  )}
                  {step === 1 ? (
                    <button
                      type="button"
                      disabled={selectedServices.length === 0}
                      onClick={() => setStep(2)}
                      className="min-h-12 rounded-[4px] bg-ink px-8 text-sm font-semibold text-paper transition-colors enabled:hover:bg-plum-700 disabled:bg-[#d9bfd0] disabled:text-plum-800"
                    >
                      Continuar
                    </button>
                  ) : step === 2 ? (
                    <button
                      type="button"
                      disabled={!selectedTime || !selectedDate}
                      onClick={() => setStep(3)}
                      className="min-h-12 rounded-[4px] bg-ink px-8 text-sm font-semibold text-paper transition-colors enabled:hover:bg-plum-700 disabled:bg-[#d9bfd0] disabled:text-plum-800"
                    >
                      Continuar
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishBooking}
                      className="min-h-12 rounded-[4px] bg-ink px-8 text-sm font-semibold text-paper transition-colors hover:bg-plum-700"
                    >
                      Confirmar agendamento
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
