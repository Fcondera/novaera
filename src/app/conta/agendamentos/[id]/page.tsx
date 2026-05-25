"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Scissors,
  UserRound,
  Calendar,
  Clock,
  Phone,
  BadgeCheck,
  ChevronLeft,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/conta/status-badge";
import { buscarAgendamento, clienteAtual } from "@/lib/conta-data";
import { formatarData, formatarPreco } from "@/lib/data";
import { cn } from "@/lib/utils";

function Linha({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Scissors;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div className="font-medium text-foreground">{children}</div>
      </div>
    </div>
  );
}

export default function DetalhesAgendamentoPage() {
  const params = useParams<{ id: string }>();
  const agendamento = buscarAgendamento(params.id);

  if (!agendamento) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Agendamento não encontrado
        </h1>
        <Link
          href="/conta"
          className={cn(buttonVariants({ variant: "outline" }), "h-9")}
        >
          Voltar para meus agendamentos
        </Link>
      </div>
    );
  }

  const { servico, barbeiro, data, horario, status } = agendamento;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/conta"
          className="flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ChevronLeft className="size-4" />
          Voltar
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Detalhes do Agendamento
        </h1>
      </div>

      <div className="divide-y divide-border rounded-xl border border-border bg-card px-4">
        <Linha icon={Scissors} label="Serviço">
          <div className="flex items-center justify-between">
            <span>{servico.nome}</span>
            <span>{formatarPreco(servico.preco)}</span>
          </div>
        </Linha>
        <Linha icon={UserRound} label="Barbeiro">
          {barbeiro.nome}
        </Linha>
        <Linha icon={Calendar} label="Data">
          {formatarData(data)}
        </Linha>
        <Linha icon={Clock} label="Horário">
          {horario}
        </Linha>
        <Linha icon={Phone} label="Cliente">
          <div>{clienteAtual.nome}</div>
          <div className="text-sm font-normal text-muted-foreground">
            {clienteAtual.whatsapp}
          </div>
        </Linha>
        <Linha icon={BadgeCheck} label="Status">
          <StatusBadge status={status} />
        </Linha>
      </div>

      {status === "confirmado" && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/agendar"
            className={cn(
              buttonVariants(),
              "h-11 flex-1 text-sm font-semibold uppercase tracking-wide"
            )}
          >
            Reagendar
          </Link>
          <Button
            variant="outline"
            className="h-11 flex-1 text-sm font-semibold uppercase tracking-wide text-destructive"
          >
            Cancelar agendamento
          </Button>
        </div>
      )}
    </div>
  );
}
