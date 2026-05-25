import { servicos, barbeiros, planos } from "./data";
import type { AgendamentoSalvo, DadosCliente, PlanoAtivo } from "./types";

const s = Object.fromEntries(servicos.map((x) => [x.id, x]));
const b = Object.fromEntries(barbeiros.map((x) => [x.id, x]));

export const agendamentos: AgendamentoSalvo[] = [
  {
    id: "1",
    servico: s["corte-masculino"],
    barbeiro: b["bruno-silva"],
    data: new Date(2026, 4, 26),
    horario: "10:00",
    status: "confirmado",
  },
  {
    id: "2",
    servico: s["barba"],
    barbeiro: b["rafael-braga"],
    data: new Date(2026, 4, 30),
    horario: "15:00",
    status: "confirmado",
  },
  {
    id: "3",
    servico: s["corte-barba"],
    barbeiro: b["rafael-braga"],
    data: new Date(2026, 4, 8),
    horario: "14:30",
    status: "concluido",
  },
  {
    id: "4",
    servico: s["corte-masculino"],
    barbeiro: b["bruno-silva"],
    data: new Date(2026, 3, 24),
    horario: "10:00",
    status: "concluido",
  },
  {
    id: "5",
    servico: s["barba"],
    barbeiro: b["rafael-braga"],
    data: new Date(2026, 3, 17),
    horario: "09:30",
    status: "concluido",
  },
];

export const agendamentosProximos = agendamentos.filter(
  (a) => a.status === "confirmado"
);

export const agendamentosHistorico = agendamentos.filter(
  (a) => a.status !== "confirmado"
);

export function buscarAgendamento(id: string) {
  return agendamentos.find((a) => a.id === id);
}

export const planoAtivo: PlanoAtivo = {
  plano: planos[1], // Plano 4 Cortes
  cortesUsados: 1,
  vencimento: new Date(2026, 4, 30),
  ativo: true,
};

export const outrosPlanos = planos.filter((p) => p.id !== planoAtivo.plano.id);

export const clienteAtual: DadosCliente = {
  nome: "João da Silva",
  whatsapp: "(11) 99999-9999",
  email: "joao@email.com",
  observacao: "",
};
