import { Plus, Pencil } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { barbeiros } from "@/lib/data";

const telefones: Record<string, string> = {
  "bruno-silva": "(11) 99999-9999",
  "rafael-braga": "(11) 98888-8888",
  "gabriel-santos": "(11) 97777-7777",
  "lucas-almeida": "(11) 96666-6666",
};

export default function BarbeirosAdminPage() {
  return (
    <>
      <AdminPageHeader title={`${barbeiros.length} Barbeiros`}>
        <Button className="h-9 text-xs font-semibold uppercase tracking-wide">
          <Plus className="size-4" />
          Novo barbeiro
        </Button>
      </AdminPageHeader>

      <div className="space-y-3">
        {barbeiros.map((b) => (
          <div
            key={b.id}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
          >
            <Avatar className="size-12">
              <AvatarImage src={b.foto} alt={b.nome} />
              <AvatarFallback>{b.nome.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-foreground">{b.nome}</p>
              <p className="text-sm text-muted-foreground">{b.especialidade}</p>
              <p className="text-sm text-muted-foreground">{telefones[b.id]}</p>
            </div>
            <Switch defaultChecked aria-label={`Ativar ${b.nome}`} />
            <Button variant="ghost" size="icon-sm" aria-label="Editar">
              <Pencil className="size-4" />
            </Button>
          </div>
        ))}
      </div>
    </>
  );
}
