import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { planoAtivo, outrosPlanos } from "@/lib/conta-data";
import { formatarData, formatarPreco } from "@/lib/data";

export default function PlanosPage() {
  const { plano, cortesUsados, vencimento, ativo } = planoAtivo;
  const total = plano.cortes === "ilimitado" ? null : plano.cortes;
  const disponiveis = total === null ? null : total - cortesUsados;
  const percent =
    total === null || disponiveis === null ? 100 : Math.round((disponiveis / total) * 100);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Planos e Cortes
      </h1>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground">Meu plano atual</h2>
        <div className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">{plano.nome}</p>
              <p className="text-sm text-muted-foreground">
                {formatarPreco(plano.preco)} / mês
              </p>
            </div>
            {ativo && (
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                Ativo
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Cortes disponíveis</span>
              <span className="font-medium text-foreground">
                {total === null ? "Ilimitado" : `${disponiveis} de ${total}`}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
            <span className="text-muted-foreground">Vencimento</span>
            <span className="font-medium text-foreground">
              {formatarData(vencimento)}
            </span>
          </div>

          <Button className="h-10 w-full text-xs font-semibold uppercase tracking-wide">
            Ver detalhes do plano
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground">Outros planos</h2>
        <div className="space-y-3">
          {outrosPlanos.map((p) => (
            <button
              key={p.id}
              type="button"
              className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40"
            >
              <div>
                <p className="font-semibold text-foreground">{p.nome}</p>
                <p className="text-sm text-muted-foreground">
                  {formatarPreco(p.preco)} / mês ·{" "}
                  {p.cortes === "ilimitado"
                    ? "cortes ilimitados"
                    : `${p.cortes} cortes por mês`}
                </p>
              </div>
              <ChevronRight className="size-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
