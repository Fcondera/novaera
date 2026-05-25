import { MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer id="contato" className="border-t border-border bg-neutral-950 text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Logo className="[&_span:first-child]:text-white" />
          <p className="max-w-xs text-sm text-neutral-400">
            Mais que um corte, uma nova experiência. Tradição e estilo em cada detalhe.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contato</h3>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" /> Rua das Tesouras, 123 - Centro
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" /> (11) 99999-9999
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" /> contato@novaera.com.br
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Horário</h3>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Segunda a Sexta: 08h - 20h</li>
            <li>Sábado: 08h - 18h</li>
            <li>Domingo: Fechado</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Nova Era Barbearia. Todos os direitos reservados.
      </div>
    </footer>
  );
}
