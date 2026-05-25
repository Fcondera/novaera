import type { Servico, Barbeiro, Plano } from "./types";

export const servicos: Servico[] = [
  { id: "corte-masculino", nome: "Corte Masculino", duracaoMin: 30, preco: 25, icone: "corte" },
  { id: "barba", nome: "Barba", duracaoMin: 20, preco: 20, icone: "barba" },
  { id: "corte-barba", nome: "Corte + Barba", duracaoMin: 50, preco: 40, icone: "corte-barba" },
  { id: "sobrancelha", nome: "Sobrancelha", duracaoMin: 15, preco: 15, icone: "sobrancelha" },
  { id: "corte-infantil", nome: "Corte Infantil", duracaoMin: 30, preco: 20, icone: "infantil" },
];

export const barbeiros: Barbeiro[] = [
  {
    id: "bruno-silva",
    nome: "Bruno Silva",
    especialidade: "Especialista em cortes",
    avaliacao: 4.9,
    foto: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "rafael-braga",
    nome: "Rafael Braga",
    especialidade: "Especialista em barbas",
    avaliacao: 4.8,
    foto: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: "gabriel-santos",
    nome: "Gabriel Santos",
    especialidade: "Degradê e pigmentação",
    avaliacao: 4.9,
    foto: "https://i.pravatar.cc/150?img=51",
  },
  {
    id: "lucas-almeida",
    nome: "Lucas Almeida",
    especialidade: "Cortes modernos",
    avaliacao: 4.8,
    foto: "https://i.pravatar.cc/150?img=68",
  },
];

export const horarios: string[] = [
  "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00",
];

export const planos: Plano[] = [
  { id: "plano-2", nome: "Plano 2 Cortes", cortes: 2, preco: 60, periodo: "Mensal" },
  { id: "plano-4", nome: "Plano 4 Cortes", cortes: 4, preco: 100, periodo: "Mensal" },
  { id: "plano-6", nome: "Plano 6 Cortes", cortes: 6, preco: 140, periodo: "Mensal" },
  { id: "plano-ilimitado", nome: "Plano Ilimitado", cortes: "ilimitado", preco: 199, periodo: "Mensal" },
];

export function formatarPreco(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarData(data: Date): string {
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
