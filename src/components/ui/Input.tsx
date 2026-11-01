import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

// Boxed fields with the site's 2px ink outline; gold focus ring comes from :focus-visible in globals.css
const field =
  "block w-full border-2 border-ink bg-white px-4 text-base text-ink placeholder:text-ink-soft/70 focus:outline-3 focus:outline-offset-2 focus:outline-gold aria-[invalid=true]:border-coral";

type FieldShell = { label: string; hint?: string; className?: string; id: string };

function Label({ id, label, hint }: { id: string; label: string; hint?: string }) {
  return (
    <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-4 font-semibold">
      {label}
      {hint ? <span className="font-mono text-[0.75rem] font-normal text-ink-soft">{hint}</span> : null}
    </label>
  );
}

export type InputProps = FieldShell & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "id">;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, hint, className, id, ...props }, ref) {
  return (
    <div className={className}>
      <Label id={id} label={label} hint={hint} />
      <input ref={ref} id={id} className={cn(field, "h-12")} {...props} />
    </div>
  );
});

export type TextareaProps = FieldShell & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id">;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, className, id, rows = 5, ...props },
  ref,
) {
  return (
    <div className={className}>
      <Label id={id} label={label} hint={hint} />
      <textarea ref={ref} id={id} rows={rows} className={cn(field, "resize-y py-3 leading-relaxed")} {...props} />
    </div>
  );
});
