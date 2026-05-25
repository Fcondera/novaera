"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { BookingProgress } from "./booking-progress";
import { StepServico } from "./step-servico";
import { StepBarbeiro } from "./step-barbeiro";
import { StepData } from "./step-data";
import { StepHorario } from "./step-horario";
import { StepCliente } from "./step-cliente";
import { StepConfirmacao } from "./step-confirmacao";
import { StepSucesso } from "./step-sucesso";
import type { Agendamento, DadosCliente } from "@/lib/types";

const ETAPAS = [
  "servico",
  "barbeiro",
  "data",
  "horario",
  "cliente",
  "confirmacao",
] as const;

const ROTULOS: Record<(typeof ETAPAS)[number], string> = {
  servico: "Serviço",
  barbeiro: "Barbeiro",
  data: "Data",
  horario: "Horário",
  cliente: "Cliente",
  confirmacao: "Confirmação",
};

const AGENDAMENTO_INICIAL: Agendamento = {
  servico: null,
  barbeiro: null,
  data: null,
  horario: null,
  cliente: { nome: "", whatsapp: "", email: "", observacao: "" },
};

export function BookingWizard() {
  const [etapa, setEtapa] = useState(0);
  const [concluido, setConcluido] = useState(false);
  const [agendamento, setAgendamento] = useState<Agendamento>(AGENDAMENTO_INICIAL);

  const atualizar = (parcial: Partial<Agendamento>) =>
    setAgendamento((prev) => ({ ...prev, ...parcial }));

  const atualizarCliente = (campo: keyof DadosCliente, valor: string) =>
    setAgendamento((prev) => ({
      ...prev,
      cliente: { ...prev.cliente, [campo]: valor },
    }));

  const avancar = () => setEtapa((e) => Math.min(e + 1, ETAPAS.length - 1));
  const voltar = () => setEtapa((e) => Math.max(e - 1, 0));

  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-xl px-4 py-10">
          {concluido ? (
            <StepSucesso agendamento={agendamento} />
          ) : (
            <>
              <BookingProgress
                current={etapa + 1}
                total={ETAPAS.length}
                label={ROTULOS[ETAPAS[etapa]]}
                onBack={etapa > 0 ? voltar : undefined}
              />

              {etapa === 0 && (
                <StepServico
                  selecionado={agendamento.servico}
                  onSelect={(servico) => atualizar({ servico })}
                  onNext={avancar}
                />
              )}
              {etapa === 1 && (
                <StepBarbeiro
                  selecionado={agendamento.barbeiro}
                  onSelect={(barbeiro) => atualizar({ barbeiro })}
                  onNext={avancar}
                />
              )}
              {etapa === 2 && (
                <StepData
                  selecionada={agendamento.data}
                  onSelect={(data) => atualizar({ data })}
                  onNext={avancar}
                />
              )}
              {etapa === 3 && (
                <StepHorario
                  selecionado={agendamento.horario}
                  onSelect={(horario) => atualizar({ horario })}
                  onNext={avancar}
                />
              )}
              {etapa === 4 && (
                <StepCliente
                  dados={agendamento.cliente}
                  onChange={atualizarCliente}
                  onNext={avancar}
                />
              )}
              {etapa === 5 && (
                <StepConfirmacao
                  agendamento={agendamento}
                  onConfirm={() => setConcluido(true)}
                  onBack={voltar}
                />
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
