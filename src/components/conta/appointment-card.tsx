import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { formatarData } from "@/lib/data";
import type { AgendamentoSalvo } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AppointmentCard({
  agendamento,
  destaque = false,
  onCancelar,
}: {
  agendamento: AgendamentoSalvo;
  destaque?: boolean;
  onCancelar?: (id: string) => void;
}) {
  const { id, servico, barbeiro, data, horario, status } = agendamento;

  return (
    <div
      className={cn(
        "rounded-xl border p-4",
        destaque ? "border-primary/40 bg-primary/5" : "border-border bg-card"
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar className="size-11">
          <AvatarImage src={barbeiro.foto} alt={barbeiro.nome} />
          <AvatarFallback>{barbeiro.nome.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-foreground">{servico.nome}</p>
          <p className="text-sm text-muted-foreground">com {barbeiro.nome}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="size-3.5" />
            {formatarData(data)} às {horario}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          href={`/conta/agendamentos/${id}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-9 flex-1 text-xs font-semibold uppercase tracking-wide"
          )}
        >
          Ver detalhes
        </Link>
        {status === "confirmado" && onCancelar && (
          <Button
            variant="outline"
            className="h-9 flex-1 text-xs font-semibold uppercase tracking-wide text-destructive"
            onClick={() => onCancelar(id)}
          >
            Cancelar
          </Button>
        )}
      </div>
    </div>
  );
}
