import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BookingSummary } from "./booking-summary";
import { buttonVariants } from "@/components/ui/button";
import type { Agendamento } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StepSucesso({ agendamento }: { agendamento: Agendamento }) {
  return (
    <Card className="py-8">
      <CardContent className="space-y-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-9" />
          </span>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground">
              Agendamento confirmado com sucesso!
            </h1>
            <p className="text-sm text-muted-foreground">
              Enviamos os detalhes para o seu WhatsApp.
            </p>
          </div>
        </div>

        <div className="text-left">
          <BookingSummary agendamento={agendamento} />
        </div>

        <div className="space-y-3">
          <Link
            href="/conta"
            className={cn(
              buttonVariants(),
              "h-11 w-full text-sm font-semibold uppercase tracking-wide"
            )}
          >
            Ver meus agendamentos
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 w-full text-sm font-semibold uppercase tracking-wide"
            )}
          >
            Voltar para home
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
