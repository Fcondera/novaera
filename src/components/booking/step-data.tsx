import { StepShell } from "./step-shell";
import { MonthCalendar } from "./month-calendar";
import { Button } from "@/components/ui/button";

export function StepData({
  selecionada,
  onSelect,
  onNext,
}: {
  selecionada: Date | null;
  onSelect: (data: Date) => void;
  onNext: () => void;
}) {
  return (
    <StepShell
      title="Escolha a data"
      subtitle="Selecione o dia do seu agendamento."
      footer={
        <Button
          className="h-11 w-full text-sm font-semibold uppercase tracking-wide"
          disabled={!selecionada}
          onClick={onNext}
        >
          Continuar
        </Button>
      }
    >
      <MonthCalendar selecionada={selecionada} onSelect={onSelect} />
    </StepShell>
  );
}
