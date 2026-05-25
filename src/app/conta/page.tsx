"use client";

import { useState } from "react";
import { CalendarX } from "lucide-react";
import { AppointmentCard } from "@/components/conta/appointment-card";
import { agendamentosProximos, agendamentosHistorico } from "@/lib/conta-data";
import { cn } from "@/lib/utils";

export default function MeusAgendamentosPage() {
  const [aba, setAba] = useState<"proximos" | "historico">("proximos");
  const [proximos, setProximos] = useState(agendamentosProximos);

  const cancelar = (id: string) =>
    setProximos((prev) => prev.filter((a) => a.id !== id));

  const [destaque, ...outros] = proximos;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Meus Agendamentos
      </h1>

      <div className="flex gap-6 border-b border-border">
        {(["proximos", "historico"] as const).map((chave) => (
          <button
            key={chave}
            type="button"
            onClick={() => setAba(chave)}
            className={cn(
              "-mb-px border-b-2 pb-3 text-sm font-medium transition-colors",
              aba === chave
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {chave === "proximos" ? "Próximos" : "Histórico"}
          </button>
        ))}
      </div>

      {aba === "proximos" ? (
        proximos.length === 0 ? (
          <EstadoVazio mensagem="Você não tem agendamentos próximos." />
        ) : (
          <div className="space-y-6">
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-foreground">
                Próximo agendamento
              </h2>
              <AppointmentCard
                agendamento={destaque}
                destaque
                onCancelar={cancelar}
              />
            </section>

            {outros.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-foreground">
                  Outros agendamentos
                </h2>
                <div className="space-y-3">
                  {outros.map((a) => (
                    <AppointmentCard
                      key={a.id}
                      agendamento={a}
                      onCancelar={cancelar}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )
      ) : (
        <div className="space-y-3">
          {agendamentosHistorico.map((a) => (
            <AppointmentCard key={a.id} agendamento={a} />
          ))}
        </div>
      )}
    </div>
  );
}

function EstadoVazio({ mensagem }: { mensagem: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-12 text-center">
      <CalendarX className="size-8 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">{mensagem}</p>
    </div>
  );
}
