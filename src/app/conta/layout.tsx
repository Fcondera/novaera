import type { ReactNode } from "react";
import { ContaSidebar } from "@/components/conta/conta-sidebar";

export default function ContaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-[230px_1fr]">
          <ContaSidebar />
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
