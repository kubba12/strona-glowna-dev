import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-calantris-radial text-white">
      <div className="pointer-events-none fixed inset-0 grid-mask opacity-70" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="relative">{children}</div>
    </main>
  );
}
