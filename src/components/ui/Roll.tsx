import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Texto que rueda hacia arriba en hover (lo dispara el `a`/`button` padre).
 * La copia va con `aria-hidden` para que los lectores de pantalla lean una vez.
 */
export function Roll({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("roll", className)}>
      <span className="roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
