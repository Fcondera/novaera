import { StepShell } from "./step-shell";
import { Button } from "@/components/ui/button";
import { horarios } from "@/lib/data";
import { cn } from "@/lib/utils";

export function StepHorario({
  selecionado,
  onSelect,
  onNext,
}: {
  selecionado: string | null;
  onSelect: (horario: string) => void;
  onNext: () => void;
}) {
  return (
    <StepShell
      title="Escolha o horário"
      subtitle="Selecione o melhor horário disponível."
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
      <div className="grid grid-cols-3 gap-3">
        {horarios.map((horario) => {
          const ativo = selecionado === horario;
          return (
            <button
              key={horario}
              type="button"
              onClick={() => onSelect(horario)}
              className={cn(
                "rounded-lg border py-2.5 text-sm font-medium transition-colors",
                ativo
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-primary/40"
              )}
            >
              {horario}
            </button>
          );
        })}
      </div>
    </StepShell>
  );
}
