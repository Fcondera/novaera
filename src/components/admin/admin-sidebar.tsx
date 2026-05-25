"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  CreditCard,
  Scissors,
  UserRound,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const itens = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Agenda", href: "/admin/agenda", icon: CalendarDays },
  { label: "Clientes", href: "/admin/clientes", icon: Users },
  { label: "Planos", href: "/admin/planos", icon: CreditCard },
  { label: "Serviços", href: "/admin/servicos", icon: Scissors },
  { label: "Barbeiros", href: "/admin/barbeiros", icon: UserRound },
  { label: "Relatórios", href: "/admin/relatorios", icon: BarChart3 },
  { label: "Configurações", href: "/admin/configuracoes", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col bg-neutral-950 text-neutral-300 md:min-h-screen">
      <div className="flex flex-col gap-0.5 px-5 py-6 leading-none">
        <span className="text-lg font-extrabold tracking-tight text-white">
          NOV<span className="text-primary">A</span> ERA
        </span>
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-primary">
          Barbearia
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {itens.map((item) => {
          const ativo =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                ativo
                  ? "bg-primary text-primary-foreground"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          <LogOut className="size-4" />
          Sair
        </Link>
      </div>
    </aside>
  );
}
