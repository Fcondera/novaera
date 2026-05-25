export type Servico = {
  id: string;
  nome: string;
  duracaoMin: number;
  preco: number;
  icone: "corte" | "barba" | "corte-barba" | "sobrancelha" | "infantil";
};

export type Barbeiro = {
  id: string;
  nome: string;
  especialidade: string;
  avaliacao: number;
  foto: string;
};

export type Plano = {
  id: string;
  nome: string;
  cortes: number | "ilimitado";
  preco: number;
  periodo: string;
};

export type DadosCliente = {
  nome: string;
  whatsapp: string;
  email: string;
  observacao: string;
};

export type Agendamento = {
  servico: Servico | null;
  barbeiro: Barbeiro | null;
  data: Date | null;
  horario: string | null;
  cliente: DadosCliente;
};

export type StatusAgendamento = "confirmado" | "concluido" | "cancelado";

export type AgendamentoSalvo = {
  id: string;
  servico: Servico;
  barbeiro: Barbeiro;
  data: Date;
  horario: string;
  status: StatusAgendamento;
};

export type PlanoAtivo = {
  plano: Plano;
  cortesUsados: number;
  vencimento: Date;
  ativo: boolean;
};
