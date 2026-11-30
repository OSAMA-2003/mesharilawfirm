"use client";

import { createContext, useContext, useState } from "react";

interface ConsultationContextValue {
  selectedService: string;
  setSelectedService: (service: string) => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(
  null
);

export function ConsultationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedService, setSelectedService] = useState("استشارة قانونية");

  return (
    <ConsultationContext.Provider
      value={{ selectedService, setSelectedService }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error(
      "useConsultation must be used within a ConsultationProvider"
    );
  }
  return ctx;
}
