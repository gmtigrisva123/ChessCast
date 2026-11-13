import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium select-none " +
  "transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ease-out " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-volt text-volt-ink font-semibold hover:bg-[#e2ff7a] hover:shadow-volt",
  secondary: "bg-white/[0.07] text-fg border border-line hover:bg-white/[0.12] hover:border-line-strong",
  outline: "border border-line-strong text-fg hover:bg-white/[0.06]",
  ghost: "text-muted hover:text-fg hover:bg-white/[0.06]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13.5px]",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-[16px]",
};

export function buttonClass({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type Extra = { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ComponentProps<"button"> & Extra) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & Extra) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />;
}
