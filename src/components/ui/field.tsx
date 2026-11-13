import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const fieldClass =
  "w-full rounded-xl border border-line bg-white/[0.04] px-4 text-[15px] text-fg placeholder:text-faint " +
  "transition-[border-color,background-color,box-shadow] duration-150 hover:border-line-strong " +
  "focus:border-volt focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-volt/15 " +
  "aria-[invalid=true]:border-live aria-[invalid=true]:ring-live/15";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("mb-1.5 block text-[13.5px] font-medium text-muted", className)} {...props} />;
}
export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClass, "h-12", className)} {...props} />;
}
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldClass, "min-h-32 resize-y py-3 leading-relaxed", className)} {...props} />;
}
export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(fieldClass, "h-12 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
    </div>
  );
}
