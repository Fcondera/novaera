import { StatusBadge } from "@/components/conta/status-badge";
import { agendamentosHistorico } from "@/lib/conta-data";
import { formatarData, formatarPreco } from "@/lib/data";

export default function HistoricoPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Histórico de Serviços
      </h1>

      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {agendamentosHistorico.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">
                {formatarData(a.data)} · {a.horario}
              </p>
              <p className="font-semibold text-foreground">{a.servico.nome}</p>
              <p className="text-sm text-muted-foreground">com {a.barbeiro.nome}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-semibold text-foreground">
                {formatarPreco(a.servico.preco)}
              </span>
              <StatusBadge status={a.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
