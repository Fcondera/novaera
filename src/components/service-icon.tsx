import { Scissors, Brush, Sparkles, Eye, Baby } from "lucide-react";
import type { Servico } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconMap = {
  corte: Scissors,
  barba: Brush,
  "corte-barba": Sparkles,
  sobrancelha: Eye,
  infantil: Baby,
} as const;

export function ServiceIcon({
  icone,
  className,
}: {
  icone: Servico["icone"];
  className?: string;
}) {
  const Icon = iconMap[icone];
  return <Icon className={cn("size-5", className)} />;
}
