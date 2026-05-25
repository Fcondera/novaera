import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import {
  agendaBarbeiros,
  horariosAgenda,
  blocosAgenda,
} from "@/lib/admin-data";
import { dataHoje } from "@/lib/admin-data";
import { formatarData } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AgendaPage() {
  const blocos = new Map(
    blocosAgenda.map((b) => [`${b.barbeiroId}-${b.horario}`, b])
  );

  return (
    <>
      <AdminPageHeader title="Agenda">
        <Button className="h-9 text-xs font-semibold uppercase tracking-wide">
          <Plus className="size-4" />
          Novo agendamento
        </Button>
      </AdminPageHeader>

      <div className="mb-4 flex items-center gap-3">
        <Button variant="outline" className="h-9 text-xs font-semibold uppercase tracking-wide">
          Hoje
        </Button>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Dia anterior">
            <ChevronLeft className="size-4" />
          </Button>
          <span className="text-sm font-medium text-foreground">
            {formatarData(dataHoje)}
          </span>
          <Button variant="ghost" size="icon-sm" aria-label="Próximo dia">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <div className="min-w-[640px]">
          {/* Cabeçalho de barbeiros */}
          <div className="grid grid-cols-[72px_repeat(3,1fr)] border-b border-border">
            <div />
            {agendaBarbeiros.map((b) => (
              <div
                key={b.id}
                className="border-l border-border p-3 text-center text-sm font-semibold text-foreground"
              >
                {b.nome}
              </div>
            ))}
          </div>

          {/* Linhas de horário */}
          {horariosAgenda.map((h) => (
            <div
              key={h}
              className="grid min-h-[64px] grid-cols-[72px_repeat(3,1fr)] border-b border-border last:border-b-0"
            >
              <div className="p-2 text-xs text-muted-foreground">{h}</div>
              {agendaBarbeiros.map((b) => {
                const bloco = blocos.get(`${b.id}-${h}`);
                return (
                  <div key={b.id} className="border-l border-border p-1.5">
                    {bloco && (
                      <div
                        className={cn(
                          "h-full rounded-md border p-2 text-xs",
                          bloco.status === "confirmado"
                            ? "border-primary/30 bg-primary/10"
                            : "border-border bg-muted"
                        )}
                      >
                        <p className="font-semibold text-foreground">{bloco.cliente}</p>
                        <p className="text-muted-foreground">{bloco.servico}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
