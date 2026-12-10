import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";
import { Roll } from "./Roll";

type Variant = "primary" | "outline" | "ghost" | "light" | "whatsapp";
type Size = "md" | "lg";

/*
 * Todos los botones (menos WhatsApp) llevan el barrido diagonal en hover:
 * `--wipe` es el color que entra. El vino sigue reservado para la acción
 * principal, «Cotiza tu arreglo».
 */
const VARIANTS: Record<Variant, string> = {
  primary: "wipe bg-wine text-cream-50 [--wipe:var(--color-ink)]",
  outline:
    "wipe border border-ink/25 text-ink hover:text-cream-50 hover:border-ink [--wipe:var(--color-ink)]",
  ghost: "text-ink hover:bg-ink/5",
  /* Sobre fotos o fondos oscuros. */
  light:
    "wipe border border-cream-50/35 text-cream-50 hover:text-ink [--wipe:var(--color-cream-50)]",
  /* Verde de marca de WhatsApp: se usa solo donde el canal debe reconocerse
     de inmediato, como el botón flotante. */
  whatsapp: "bg-[#25D366] text-[#0b3d20] hover:bg-[#1eb855] shadow-md hover:shadow-lg",
};

/* 48px de alto en `md`, dentro del rango de 44–56px que recomiendan las
   guías de CTA y cómodo como objetivo táctil. */
const SIZES: Record<Size, string> = {
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-lg font-medium " +
  "font-display tracking-tight transition-[color,background-color,border-color] duration-300 " +
  "whitespace-nowrap";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  /** Coloca el icono después del texto en vez de antes. */
  iconAfter?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
  /** Fuerza `target="_blank"`; por defecto se infiere de la URL. */
  external?: boolean;
}

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

function classesFor({ variant = "primary", size = "md", fullWidth, className }: CommonProps) {
  return cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && "w-full", className);
}

function content({ icon, iconAfter, children }: CommonProps) {
  const glyph = icon ? <Icon name={icon} size={20} className="shrink-0" /> : null;

  return (
    <>
      {!iconAfter && glyph}
      <Roll>{children}</Roll>
      {iconAfter && glyph}
    </>
  );
}

export function ButtonLink({ href, external, ...props }: LinkProps) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classesFor(props)}
      >
        {content(props)}
      </a>
    );
  }

  return (
    <Link href={href} className={classesFor(props)}>
      {content(props)}
    </Link>
  );
}

export function Button({
  variant,
  size,
  icon,
  iconAfter,
  fullWidth,
  className,
  children,
  ...rest
}: NativeButtonProps) {
  const props = { variant, size, icon, iconAfter, fullWidth, className, children };

  return (
    <button className={classesFor(props)} {...rest}>
      {content(props)}
    </button>
  );
}
