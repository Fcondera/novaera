"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clienteAtual } from "@/lib/conta-data";

export default function MeusDadosPage() {
  const [dados, setDados] = useState(clienteAtual);
  const [salvo, setSalvo] = useState(false);

  const alterar = (campo: keyof typeof dados, valor: string) => {
    setDados((prev) => ({ ...prev, [campo]: valor }));
    setSalvo(false);
  };

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvo(true);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Meus Dados
      </h1>

      <form
        onSubmit={salvar}
        className="space-y-4 rounded-xl border border-border bg-card p-5"
      >
        <div className="space-y-2">
          <Label htmlFor="nome">Nome completo</Label>
          <Input
            id="nome"
            value={dados.nome}
            onChange={(e) => alterar("nome", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp</Label>
          <Input
            id="whatsapp"
            value={dados.whatsapp}
            onChange={(e) => alterar("whatsapp", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={dados.email}
            onChange={(e) => alterar("email", e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Button
            type="submit"
            className="h-10 text-xs font-semibold uppercase tracking-wide"
          >
            Salvar alterações
          </Button>
          {salvo && (
            <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
              <Check className="size-4" />
              Alterações salvas!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
