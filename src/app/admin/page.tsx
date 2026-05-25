import Link from "next/link";
import { CalendarDays, Wallet, UserPlus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/conta/status-badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  dashboardStats,
  proximosAgendamentos,
  dataHoje,
} from "@/lib/admin-data";
import { formatarData, formatarPreco } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  return (
    <>
      <AdminPageHeader title="Dashboard">
        <span className="text-sm text-muted-foreground">
          {formatarData(dataHoje)}
        </span>
        <span className="text-sm font-medium text-foreground">Olá, Admin</span>
      </AdminPageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={CalendarDays}
          label="Agendamentos hoje"
          value={String(dashboardStats.agendamentosHoje)}
        />
        <StatCard
          icon={Wallet}
          label="Faturamento hoje"
          value={formatarPreco(dashboardStats.faturamentoHoje)}
        />
        <StatCard
          icon={UserPlus}
          label="Novos clientes"
          value={String(dashboardStats.novosClientes)}
        />
      </div>

      <section className="mt-8 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="font-semibold text-foreground">Próximos agendamentos</h2>
          <Link
            href="/admin/agenda"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 text-xs font-semibold uppercase tracking-wide"
            )}
          >
            Ver agenda completa
          </Link>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">Horário</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Serviço</TableHead>
              <TableHead>Barbeiro</TableHead>
              <TableHead className="px-5 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {proximosAgendamentos.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="px-5 font-medium">{a.horario}</TableCell>
                <TableCell>{a.cliente}</TableCell>
                <TableCell className="text-muted-foreground">{a.servico}</TableCell>
                <TableCell className="text-muted-foreground">{a.barbeiro}</TableCell>
                <TableCell className="px-5 text-right">
                  <StatusBadge status={a.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </>
  );
}
