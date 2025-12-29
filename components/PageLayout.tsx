"use client";

import { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <main id="main-content" className="p-12 flex flex-col gap-12" role="main">
      {children}
    </main>
  );
}
