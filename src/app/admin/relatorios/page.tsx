import { Wallet, CalendarCheck, Receipt, Users } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatCard } from "@/components/admin/stat-card";
import { formatarPreco } from "@/lib/data";

const faturamentoMensal = [
  { mes: "Dez", valor: 5200 },
  { mes: "Jan", valor: 6100 },
  { mes: "Fev", valor: 5800 },
  { mes: "Mar", valor: 7200 },
  { mes: "Abr", valor: 6900 },
  { mes: "Mai", valor: 8100 },
];

const servicosPopulares = [
  { nome: "Corte Masculino", percent: 45 },
  { nome: "Corte + Barba", percent: 28 },
  { nome: "Barba", percent: 17 },
  { nome: "Sobrancelha", percent: 10 },
];

export default function RelatoriosPage() {
  const maxFat = Math.max(...faturamentoMensal.map((m) => m.valor));

  return (
    <>
      <AdminPageHeader title="Relatórios" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Wallet} label="Faturamento do mês" value={formatarPreco(8100)} />
        <StatCard icon={CalendarCheck} label="Agendamentos no mês" value="142" />
        <StatCard icon={Receipt} label="Ticket médio" value={formatarPreco(32)} />
        <StatCard icon={Users} label="Clientes ativos" value="86" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-6 font-semibold text-foreground">Faturamento por mês</h2>
          <div className="flex h-48 gap-3">
            {faturamentoMensal.map((m) => (
              <div key={m.mes} className="flex h-full flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-md bg-primary/80 transition-all"
                    style={{ height: `${Math.round((m.valor / maxFat) * 100)}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{m.mes}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-6 font-semibold text-foreground">Serviços mais procurados</h2>
          <div className="space-y-4">
            {servicosPopulares.map((s) => (
              <div key={s.nome} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{s.nome}</span>
                  <span className="text-muted-foreground">{s.percent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${s.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
