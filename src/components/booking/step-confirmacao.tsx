import { StepShell } from "./step-shell";
import { BookingSummary } from "./booking-summary";
import { Button } from "@/components/ui/button";
import type { Agendamento } from "@/lib/types";

export function StepConfirmacao({
  agendamento,
  onConfirm,
  onBack,
}: {
  agendamento: Agendamento;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <StepShell
      title="Confirme seu agendamento"
      subtitle="Confira os detalhes e confirme."
      footer={
        <div className="space-y-3">
          <Button
            className="h-11 w-full text-sm font-semibold uppercase tracking-wide"
            onClick={onConfirm}
          >
            Confirmar agendamento
          </Button>
          <Button
            variant="outline"
            className="h-11 w-full text-sm font-semibold uppercase tracking-wide"
            onClick={onBack}
          >
            Voltar
          </Button>
        </div>
      }
    >
      <BookingSummary agendamento={agendamento} />
    </StepShell>
  );
}
