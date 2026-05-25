import { ChevronLeft } from "lucide-react";

export function BookingProgress({
  current,
  total,
  label,
  onBack,
}: {
  current: number;
  total: number;
  label: string;
  onBack?: () => void;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="mb-6 space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              <ChevronLeft className="size-4" />
              Voltar
            </button>
          )}
          <span>
            Agendamento <span className="text-foreground">/ {label}</span>
          </span>
        </div>
        <span className="text-muted-foreground">
          Etapa {current} de {total}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
