"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];
const DIAS_SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

function mesmaData(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function MonthCalendar({
  selecionada,
  onSelect,
}: {
  selecionada: Date | null;
  onSelect: (data: Date) => void;
}) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const [visivel, setVisivel] = useState(() => {
    const base = selecionada ?? hoje;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const ano = visivel.getFullYear();
  const mes = visivel.getMonth();
  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();

  const podeVoltar =
    ano > hoje.getFullYear() ||
    (ano === hoje.getFullYear() && mes > hoje.getMonth());

  const celulas: (Date | null)[] = [];
  for (let i = 0; i < primeiroDiaSemana; i++) celulas.push(null);
  for (let dia = 1; dia <= diasNoMes; dia++) celulas.push(new Date(ano, mes, dia));

  return (
    <div className="rounded-xl border border-border p-4">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setVisivel(new Date(ano, mes - 1, 1))}
          disabled={!podeVoltar}
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm font-semibold text-foreground">
          {MESES[mes]} {ano}
        </span>
        <button
          type="button"
          onClick={() => setVisivel(new Date(ano, mes + 1, 1))}
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1 text-center">
        {DIAS_SEMANA.map((dia, i) => (
          <span key={i} className="text-xs font-medium text-muted-foreground">
            {dia}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {celulas.map((data, i) => {
          if (!data) return <span key={i} />;
          const passada = data < hoje;
          const ativa = selecionada ? mesmaData(data, selecionada) : false;
          const ehHoje = mesmaData(data, hoje);
          return (
            <button
              key={i}
              type="button"
              disabled={passada}
              onClick={() => onSelect(data)}
              className={cn(
                "flex aspect-square items-center justify-center rounded-md text-sm transition-colors",
                ativa && "bg-primary font-semibold text-primary-foreground",
                !ativa && !passada && "text-foreground hover:bg-muted",
                !ativa && ehHoje && "font-semibold text-primary",
                passada && "text-muted-foreground/30"
              )}
            >
              {data.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
