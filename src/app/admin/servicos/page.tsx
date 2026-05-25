import { Plus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { RowActions } from "@/components/admin/row-actions";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { servicos, formatarPreco } from "@/lib/data";

export default function ServicosAdminPage() {
  return (
    <>
      <AdminPageHeader title={`${servicos.length} Serviços`}>
        <Button className="h-9 text-xs font-semibold uppercase tracking-wide">
          <Plus className="size-4" />
          Novo serviço
        </Button>
      </AdminPageHeader>

      <div className="rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">Serviço</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead className="px-5 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {servicos.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="px-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ServiceIcon icone={s.icone} className="size-4" />
                    </span>
                    <span className="font-medium">{s.nome}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{s.duracaoMin} min</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatarPreco(s.preco)}
                </TableCell>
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
