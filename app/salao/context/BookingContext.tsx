'use client';

import React, { createContext, useContext, useState } from 'react';
import { Professional, Service } from '../types/salon';
import { salonServices, salonProfessionals } from '../data/salonData';

interface BookingContextType {
  isOpen: boolean;
  selectedProfessional: Professional | null;
  selectedServices: Service[];
  selectedDate: string;
  selectedTime: string;
  clientName: string;
  clientPhone: string;
  clientNotes: string;
  setClientName: (name: string) => void;
  setClientPhone: (phone: string) => void;
  setClientNotes: (notes: string) => void;
  openBooking: (professional?: Professional, preselectedServiceId?: string) => void;
  closeBooking: () => void;
  setSelectedProfessional: (prof: Professional) => void;
  toggleService: (service: Service) => void;
  setSelectedDate: (date: string) => void;
  setSelectedTime: (time: string) => void;
  totalDurationMinutes: number;
  totalEstimatedPrice: number;
  availableServicesForCurrentProf: Service[];
  resetBooking: () => void;
}

const weekdayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

const toLocalISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Próximo dia em que o profissional atende (a partir de amanhã). */
const nextAvailableDate = (prof: Professional) => {
  for (let i = 1; i <= 14; i++) {
    const candidate = new Date();
    candidate.setDate(candidate.getDate() + i);
    if (prof.availableDays.includes(weekdayNames[candidate.getDay()])) {
      return toLocalISODate(candidate);
    }
  }
  const fallback = new Date();
  fallback.setDate(fallback.getDate() + 1);
  return toLocalISODate(fallback);
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProfessional, setSelectedProfessionalState] = useState<Professional | null>(null);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientNotes, setClientNotes] = useState<string>('');

  const setSelectedProfessional = (prof: Professional) => {
    setSelectedProfessionalState(prof);
    // Filtrar apenas serviços que este profissional realiza
    setSelectedServices((prev) =>
      prev.filter((service) => prof.serviceIds.includes(service.id))
    );
    setSelectedTime('');
    setSelectedDate(nextAvailableDate(prof));
  };

  const openBooking = (professional?: Professional, preselectedServiceId?: string) => {
    const profToSet = professional || salonProfessionals[0];
    setSelectedProfessionalState(profToSet);

    if (preselectedServiceId) {
      const foundService = salonServices.find((s) => s.id === preselectedServiceId);
      if (foundService && profToSet.serviceIds.includes(foundService.id)) {
        setSelectedServices([foundService]);
      } else {
        // Se o profissional não faz este serviço, limpa seleção prévia
        setSelectedServices([]);
      }
    } else {
      setSelectedServices([]);
    }

    // Data padrão: próximo dia em que o profissional atende
    setSelectedDate(nextAvailableDate(profToSet));
    setSelectedTime('');

    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
  };

  const resetBooking = () => {
    setSelectedServices([]);
    setSelectedTime('');
    setClientName('');
    setClientPhone('');
    setClientNotes('');
  };

  const toggleService = (service: Service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      if (exists) {
        return prev.filter((s) => s.id !== service.id);
      }
      return [...prev, service];
    });
  };

  const availableServicesForCurrentProf = selectedProfessional
    ? salonServices.filter((s) => selectedProfessional.serviceIds.includes(s.id))
    : [];

  const totalDurationMinutes = selectedServices.reduce(
    (acc, s) => acc + s.durationMinutes,
    0
  );

  const totalEstimatedPrice = selectedServices.reduce(
    (acc, s) => acc + s.price,
    0
  );

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        selectedProfessional,
        selectedServices,
        selectedDate,
        selectedTime,
        clientName,
        clientPhone,
        clientNotes,
        setClientName,
        setClientPhone,
        setClientNotes,
        openBooking,
        closeBooking,
        setSelectedProfessional,
        toggleService,
        setSelectedDate,
        setSelectedTime,
        totalDurationMinutes,
        totalEstimatedPrice,
        availableServicesForCurrentProf,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking deve ser usado dentro de um BookingProvider');
  }
  return context;
}
