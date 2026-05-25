"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, CreditCard, History, User, LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const itens = [
  { label: "Meus Agendamentos", href: "/conta", icon: Calendar },
  { label: "Planos e Cortes", href: "/conta/planos", icon: CreditCard },
  { label: "Histórico de Serviços", href: "/conta/historico", icon: History },
  { label: "Meus Dados", href: "/conta/dados", icon: User },
];

export function ContaSidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-xl border border-border bg-card p-4">
      <div className="mb-6 px-2">
        <Logo href="/" />
      </div>

      <nav className="space-y-1">
        {itens.map((item) => {
          const ativo =
            item.href === "/conta"
              ? pathname === "/conta" || pathname.startsWith("/conta/agendamentos")
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                ativo
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}

        <Link
          href="/"
          className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <LogOut className="size-4" />
          Sair
        </Link>
      </nav>
    </aside>
  );
}
