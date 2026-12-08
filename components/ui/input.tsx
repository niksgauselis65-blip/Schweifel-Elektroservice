// Basierend auf shadcn/ui Input & Textarea (MIT).
import * as React from "react";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border-2 border-line bg-white px-4 text-base text-graphite placeholder:text-cable/70 transition-colors focus:border-graphite focus:outline-none aria-[invalid=true]:border-signal";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(field, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(field, "min-h-32 py-3", className)} {...props} />;
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("mb-1.5 block text-sm font-semibold text-graphite", className)} {...props} />;
}
