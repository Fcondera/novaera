import { Scissors, UserRound, Calendar, Clock, Phone } from "lucide-react";
import type { Agendamento } from "@/lib/types";
import { formatarData, formatarPreco } from "@/lib/data";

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

export function BookingSummary({ agendamento }: { agendamento: Agendamento }) {
  const { servico, barbeiro, data, horario, cliente } = agendamento;

  return (
    <div className="divide-y divide-border rounded-xl border border-border px-4">
      {servico && (
        <Linha icon={Scissors} label="Serviço">
          <div className="flex items-center justify-between">
            <span>{servico.nome}</span>
            <span>{formatarPreco(servico.preco)}</span>
          </div>
        </Linha>
      )}
      {barbeiro && (
        <Linha icon={UserRound} label="Barbeiro">
          {barbeiro.nome}
        </Linha>
      )}
      {data && (
        <Linha icon={Calendar} label="Data">
          {formatarData(data)}
        </Linha>
      )}
      {horario && (
        <Linha icon={Clock} label="Horário">
          {horario}
        </Linha>
      )}
      {cliente.nome && (
        <Linha icon={Phone} label="Cliente">
          <div>{cliente.nome}</div>
          {cliente.whatsapp && (
            <div className="text-sm font-normal text-muted-foreground">
              {cliente.whatsapp}
            </div>
          )}
        </Linha>
      )}
    </div>
  );
}
