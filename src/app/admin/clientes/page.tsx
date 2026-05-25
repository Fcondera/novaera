"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { RowActions } from "@/components/admin/row-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { clientesAdmin } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

export default function ClientesPage() {
  const [busca, setBusca] = useState("");

  const filtrados = clientesAdmin.filter((c) =>
    c.nome.toLowerCase().includes(busca.trim().toLowerCase())
  );

  return (
    <>
      <AdminPageHeader title="Clientes">
        <Button className="h-9 text-xs font-semibold uppercase tracking-wide">
          <Plus className="size-4" />
          Novo cliente
        </Button>
      </AdminPageHeader>

      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar cliente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">Nome</TableHead>
              <TableHead>WhatsApp</TableHead>
              <TableHead>Plano</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Cortes</TableHead>
              <TableHead className="px-5 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtrados.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="px-5 font-medium">{c.nome}</TableCell>
                <TableCell className="text-muted-foreground">{c.whatsapp}</TableCell>
                <TableCell className="text-muted-foreground">
                  {c.planoNome ?? "-"}
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      c.status === "ativo"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    )}
                  >
                    {c.status === "ativo" ? "Ativo" : "Vencido"}
                  </span>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {c.cortesTotal === null
                    ? "Ilimitado"
                    : `${c.cortesUsados}/${c.cortesTotal}`}
                </TableCell>
                <TableCell className="px-5 text-right">
                  <RowActions />
                </TableCell>
              </TableRow>
            ))}
            {filtrados.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="px-5 py-10 text-center text-muted-foreground"
                >
                  Nenhum cliente encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
