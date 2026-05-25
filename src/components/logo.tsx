import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link href={href} className={cn("flex flex-col leading-none", className)}>
      <span className="text-xl font-extrabold tracking-tight text-foreground">
        NOV<span className="text-primary">A</span> ERA
      </span>
      <span className="text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-primary">
        Barbearia
      </span>
    </Link>
  );
}
