import { CheckCircle2, Star } from "lucide-react";
import { StepShell } from "./step-shell";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { barbeiros } from "@/lib/data";
import type { Barbeiro } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StepBarbeiro({
  selecionado,
  onSelect,
  onNext,
}: {
  selecionado: Barbeiro | null;
  onSelect: (barbeiro: Barbeiro) => void;
  onNext: () => void;
}) {
  return (
    <StepShell
      title="Escolha o barbeiro"
      subtitle="Selecione o profissional de sua preferência."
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
        {barbeiros.map((barbeiro) => {
          const ativo = selecionado?.id === barbeiro.id;
          return (
            <button
              key={barbeiro.id}
              type="button"
              onClick={() => onSelect(barbeiro)}
              className={cn(
                "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors",
                ativo ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              )}
            >
              <Avatar className="size-12">
                <AvatarImage src={barbeiro.foto} alt={barbeiro.nome} />
                <AvatarFallback>{barbeiro.nome.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{barbeiro.nome}</p>
                <p className="text-sm text-muted-foreground">{barbeiro.especialidade}</p>
                <span className="mt-1 flex items-center gap-1 text-xs font-medium text-amber-500">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" />
                  {barbeiro.avaliacao.toFixed(1)}
                </span>
              </div>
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
