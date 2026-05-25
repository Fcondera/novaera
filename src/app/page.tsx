import Image from "next/image";
import Link from "next/link";
import { Award, Snowflake, Crown, Star } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServiceIcon } from "@/components/service-icon";
import { buttonVariants } from "@/components/ui/button";
import { servicos, formatarPreco } from "@/lib/data";
import { cn } from "@/lib/utils";

const features = [
  { icon: Award, label: "Profissionais qualificados" },
  { icon: Snowflake, label: "Ambiente climatizado" },
  { icon: Crown, label: "Produtos premium" },
  { icon: Star, label: "Atendimento personalizado" },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
              Mais que um corte,
              <br />
              <span className="text-primary">uma nova experiência.</span>
            </h1>
            <p className="max-w-md text-base text-muted-foreground">
              Estilo, qualidade e confiança em cada detalhe. Agende seu horário e
              viva uma nova experiência na Nova Era Barbearia.
            </p>
            <Link
              href="/agendar"
              className={cn(buttonVariants(), "h-12 px-7 text-sm font-semibold uppercase tracking-wide")}
            >
              Agendar horário
            </Link>
          </div>

          <div className="relative h-72 overflow-hidden rounded-2xl md:h-96">
            <Image
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80"
              alt="Barbeiro cortando cabelo de um cliente"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-border bg-muted/40">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.label} className="flex flex-col items-center gap-2 text-center">
                <feature.icon className="size-6 text-primary" />
                <span className="text-sm font-medium text-foreground">{feature.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Nossos Serviços</h2>
            <Link href="/agendar" className="text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {servicos.slice(0, 4).map((servico) => (
              <Link
                key={servico.id}
                href="/agendar"
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center transition-colors hover:border-primary"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ServiceIcon icone={servico.icone} className="size-6" />
                </span>
                <span className="font-semibold text-foreground">{servico.nome}</span>
                <span className="text-sm text-muted-foreground">{formatarPreco(servico.preco)}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
