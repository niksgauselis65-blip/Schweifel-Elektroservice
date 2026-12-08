// Basierend auf shadcn/ui Button (MIT), an das Schweifel-Designsystem angepasst.
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-signal text-white hover:bg-signal-dark",
        outline: "border-2 border-graphite text-graphite hover:bg-graphite hover:text-white",
        ghost: "text-graphite hover:bg-isolator",
        inverse: "bg-white text-graphite hover:bg-isolator",
      },
      size: {
        default: "h-12 px-5 text-base",
        lg: "h-14 px-7 text-lg",
        sm: "h-10 px-4 text-sm",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
