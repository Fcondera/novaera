import { CheckCircle2 } from "lucide-react";
import { StepShell } from "./step-shell";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import { servicos, formatarPreco } from "@/lib/data";
import type { Servico } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StepServico({
  selecionado,
  onSelect,
  onNext,
}: {
  selecionado: Servico | null;
  onSelect: (servico: Servico) => void;
  onNext: () => void;
}) {
  return (
    <StepShell
      title="Escolha o serviço"
      subtitle="Selecione o serviço que deseja agendar."
      footer={
        <Button
          className="h-11 w-full text-sm font-semibold uppercase tracking-wide"
          disabled={!selecionado}
          onClick={onNext}
        >
          Continuar
        </Button>
      }
    >
      <div className="space-y-3">
        {servicos.map((servico) => {
          const ativo = selecionado?.id === servico.id;
          return (
            <button
              key={servico.id}
              type="button"
              onClick={() => onSelect(servico)}
              className={cn(
                "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors",
                ativo ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              )}
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ServiceIcon icone={servico.icone} />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{servico.nome}</p>
                <p className="text-sm text-muted-foreground">{servico.duracaoMin} min</p>
              </div>
              <span className="font-semibold text-foreground">{formatarPreco(servico.preco)}</span>
              {ativo ? (
                <CheckCircle2 className="size-5 text-primary" />
              ) : (
                <span className="size-5 rounded-full border border-muted-foreground/30" />
              )}
            </button>
          );
        })}
      </div>
    </StepShell>
  );
}
