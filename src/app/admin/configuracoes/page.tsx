"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function ConfiguracoesPage() {
  const [salvo, setSalvo] = useState(false);

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvo(true);
  };

  return (
    <>
      <AdminPageHeader title="Configurações" />

      <form onSubmit={salvar} className="max-w-2xl space-y-6">
        <section className="space-y-4 rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold text-foreground">Dados da barbearia</h2>
          <div className="space-y-2">
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" defaultValue="Nova Era Barbearia" onChange={() => setSalvo(false)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="telefone">Telefone</Label>
              <Input id="telefone" defaultValue="(11) 99999-9999" onChange={() => setSalvo(false)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" defaultValue="contato@novaera.com.br" onChange={() => setSalvo(false)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="endereco">Endereço</Label>
            <Input id="endereco" defaultValue="Rua das Tesouras, 123 - Centro" onChange={() => setSalvo(false)} />
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold text-foreground">Horário de funcionamento</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="abertura">Abertura</Label>
              <Input id="abertura" type="time" defaultValue="08:00" onChange={() => setSalvo(false)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fechamento">Fechamento</Label>
              <Input id="fechamento" type="time" defaultValue="20:00" onChange={() => setSalvo(false)} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-sm font-medium text-foreground">Abrir aos domingos</p>
              <p className="text-sm text-muted-foreground">Permitir agendamentos no domingo.</p>
            </div>
            <Switch onCheckedChange={() => setSalvo(false)} />
          </div>
        </section>

        <div className="flex items-center gap-3">
          <Button type="submit" className="h-10 text-xs font-semibold uppercase tracking-wide">
            Salvar configurações
          </Button>
          {salvo && (
            <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
              <Check className="size-4" />
              Configurações salvas!
            </span>
          )}
        </div>
      </form>
    </>
  );
}
