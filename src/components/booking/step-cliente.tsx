import { StepShell } from "./step-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { DadosCliente } from "@/lib/types";

export function StepCliente({
  dados,
  onChange,
  onNext,
}: {
  dados: DadosCliente;
  onChange: (campo: keyof DadosCliente, valor: string) => void;
  onNext: () => void;
}) {
  const valido = dados.nome.trim().length > 0 && dados.whatsapp.trim().length > 0;

  return (
    <StepShell
      title="Seus dados"
      subtitle="Informe seus dados para continuar."
      footer={
        <Button
          className="h-11 w-full text-sm font-semibold uppercase tracking-wide"
          disabled={!valido}
          onClick={onNext}
        >
          Continuar
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nome">Nome completo</Label>
          <Input
            id="nome"
            placeholder="João da Silva"
            value={dados.nome}
            onChange={(e) => onChange("nome", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp</Label>
          <Input
            id="whatsapp"
            placeholder="(11) 99999-9999"
            value={dados.whatsapp}
            onChange={(e) => onChange("whatsapp", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail (opcional)</Label>
          <Input
            id="email"
            type="email"
            placeholder="joao@email.com"
            value={dados.email}
            onChange={(e) => onChange("email", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="observacao">Observação (opcional)</Label>
          <Textarea
            id="observacao"
            placeholder="Ex: Quero degradê baixo"
            value={dados.observacao}
            onChange={(e) => onChange("observacao", e.target.value)}
          />
        </div>
      </div>
    </StepShell>
  );
}
