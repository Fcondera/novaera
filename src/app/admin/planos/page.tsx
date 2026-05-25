import { Plus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { RowActions } from "@/components/admin/row-actions";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { planos, formatarPreco } from "@/lib/data";

export default function PlanosAdminPage() {
  return (
    <>
      <AdminPageHeader title={`${planos.length} Planos`}>
        <Button className="h-9 text-xs font-semibold uppercase tracking-wide">
          <Plus className="size-4" />
          Novo plano
        </Button>
      </AdminPageHeader>

      <div className="rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">Nome</TableHead>
              <TableHead>Cortes</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead className="px-5 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {planos.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="px-5 font-medium">{p.nome}</TableCell>
                <TableCell className="text-muted-foreground">
                  {p.cortes === "ilimitado" ? "Ilimitado" : p.cortes}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatarPreco(p.preco)}
                </TableCell>
                <TableCell className="text-muted-foreground">{p.periodo}</TableCell>
                <TableCell className="px-5 text-right">
                  <RowActions />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
