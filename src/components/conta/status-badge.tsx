import type { StatusAgendamento } from "@/lib/types";
import { cn } from "@/lib/utils";

const config: Record<StatusAgendamento, { label: string; className: string }> = {
  confirmado: {
    label: "Confirmado",
    className: "bg-emerald-100 text-emerald-700",
  },
  concluido: {
    label: "Concluído",
    className: "bg-neutral-100 text-neutral-600",
  },
  cancelado: {
    label: "Cancelado",
    className: "bg-red-100 text-red-700",
  },
};

export function StatusBadge({ status }: { status: StatusAgendamento }) {
  const { label, className } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        className
      )}
    >
      {label}
    </span>
  );
}
