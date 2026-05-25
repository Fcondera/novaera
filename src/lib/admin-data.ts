import { barbeiros } from "./data";
import type { StatusAgendamento } from "./types";

export type AgendamentoAdmin = {
  id: string;
  horario: string;
  cliente: string;
  servico: string;
  barbeiro: string;
  status: StatusAgendamento;
};

export type StatusCliente = "ativo" | "vencido";

export type ClienteAdmin = {
  id: string;
  nome: string;
  whatsapp: string;
  planoNome: string | null;
  status: StatusCliente;
  cortesUsados: number;
  cortesTotal: number | null;
};

export type BlocoAgenda = {
  barbeiroId: string;
  horario: string;
  cliente: string;
  servico: string;
  status: StatusAgendamento;
};

export const dashboardStats = {
  agendamentosHoje: 12,
  faturamentoHoje: 300,
  novosClientes: 3,
};

export const proximosAgendamentos: AgendamentoAdmin[] = [
  { id: "1", horario: "10:00", cliente: "João Silva", servico: "Corte Masculino", barbeiro: "Bruno Silva", status: "confirmado" },
  { id: "2", horario: "11:00", cliente: "Pedro Oliveira", servico: "Corte + Barba", barbeiro: "Rafael Braga", status: "confirmado" },
  { id: "3", horario: "13:30", cliente: "Carlos Henrique", servico: "Corte Masculino", barbeiro: "Gabriel Santos", status: "confirmado" },
  { id: "4", horario: "15:00", cliente: "Lucas Martins", servico: "Barba", barbeiro: "Bruno Silva", status: "confirmado" },
];

export const clientesAdmin: ClienteAdmin[] = [
  { id: "1", nome: "João Silva", whatsapp: "(11) 99999-9999", planoNome: "4 Cortes", status: "ativo", cortesUsados: 3, cortesTotal: 4 },
  { id: "2", nome: "Pedro Oliveira", whatsapp: "(11) 98888-8888", planoNome: "2 Cortes", status: "ativo", cortesUsados: 1, cortesTotal: 2 },
  { id: "3", nome: "Carlos Henrique", whatsapp: "(11) 97777-7777", planoNome: "4 Cortes", status: "ativo", cortesUsados: 4, cortesTotal: 4 },
  { id: "4", nome: "Marcos Lima", whatsapp: "(11) 96666-6666", planoNome: "2 Cortes", status: "vencido", cortesUsados: 0, cortesTotal: 2 },
  { id: "5", nome: "Lucas Martins", whatsapp: "(11) 95555-5555", planoNome: "4 Cortes", status: "ativo", cortesUsados: 2, cortesTotal: 4 },
];

export const agendaBarbeiros = barbeiros.slice(0, 3);

export const horariosAgenda = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
];

export const blocosAgenda: BlocoAgenda[] = [
  { barbeiroId: "bruno-silva", horario: "10:00", cliente: "João Silva", servico: "Corte Masculino", status: "confirmado" },
  { barbeiroId: "rafael-braga", horario: "11:00", cliente: "Pedro Oliveira", servico: "Corte + Barba", status: "confirmado" },
  { barbeiroId: "bruno-silva", horario: "13:00", cliente: "Carlos Henrique", servico: "Corte Masculino", status: "confirmado" },
  { barbeiroId: "gabriel-santos", horario: "14:00", cliente: "Lucas Martins", servico: "Barba", status: "confirmado" },
  { barbeiroId: "rafael-braga", horario: "16:00", cliente: "Marcos Lima", servico: "Sobrancelha", status: "concluido" },
];

export const dataHoje = new Date(2026, 4, 23);
