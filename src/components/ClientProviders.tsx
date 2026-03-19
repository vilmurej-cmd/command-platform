"use client";

import { ReactNode } from "react";
import { ToastProvider } from "./Toast";
import EasterEgg from "./EasterEgg";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      {children}
      <EasterEgg />
    </ToastProvider>
  );
}
