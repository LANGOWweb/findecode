"use client";

import { ReactNode } from "react";
import { useAuthModal } from "./AuthModalProvider";

export default function AuthTrigger({
  view,
  className,
  children,
}: {
  view: "login" | "register";
  className?: string;
  children: ReactNode;
}) {
  const { open } = useAuthModal();
  return (
    <button type="button" className={className} onClick={() => open(view)}>
      {children}
    </button>
  );
}
