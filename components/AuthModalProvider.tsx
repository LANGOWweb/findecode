"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type ModalView = "closed" | "login" | "register" | "done";

type AuthModalContextValue = {
  view: ModalView;
  open: (view: "login" | "register") => void;
  close: () => void;
  setView: (view: ModalView) => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}

export default function AuthModalProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ModalView>("closed");

  useEffect(() => {
    const today = new Date().toDateString();
    const seen = localStorage.getItem("gmtc_popup_seen");
    if (seen !== today) {
      const timer = setTimeout(() => {
        setView("register");
        localStorage.setItem("gmtc_popup_seen", today);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const open = (v: "login" | "register") => setView(v);
  const close = () => setView("closed");

  return (
    <AuthModalContext.Provider value={{ view, open, close, setView }}>
      {children}
    </AuthModalContext.Provider>
  );
}
