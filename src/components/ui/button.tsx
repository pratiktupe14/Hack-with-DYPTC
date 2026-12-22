import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md font-heading text-sm font-semibold tracking-wide transition-[transform,background-color,border-color,box-shadow,filter,color] duration-200 ease-out hover:scale-[1.02] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-metallic-gold [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200",
  {
    variants: {
      variant: {
        default:
          "bg-cosmic-purple text-platinum-white hover:bg-cosmic-purple/85 hover:shadow-[0_6px_22px_-8px_rgba(120,81,215,0.65)]",
        cinematic:
          "border border-[color-mix(in_srgb,var(--theme-accent-tertiary)_55%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--theme-accent-primary)_80%,#080a20),color-mix(in_srgb,var(--theme-accent-secondary)_65%,#080a20))] text-platinum-white shadow-[0_6px_24px_-8px_var(--theme-glow)] hover:brightness-110 hover:shadow-[0_10px_30px_-8px_var(--theme-glow)]",
        gold: "bg-metallic-gold text-cosmic-black hover:bg-metallic-gold/90 hover:shadow-[0_8px_24px_-8px_rgba(255,201,108,0.55)]",
        secondary:
          "border border-border bg-surface-2 text-platinum-white hover:border-platinum-white/25 hover:bg-surface-3",
        outline:
          "border border-border bg-transparent text-platinum-white hover:border-[var(--theme-accent-primary)] hover:bg-white/5",
        ghost:
          "bg-transparent text-platinum-white/85 hover:bg-white/8 hover:text-platinum-white hover:scale-100",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/85",
        link: "text-metallic-gold underline-offset-4 hover:underline hover:scale-100",
      },
      size: {
        default: "min-h-10 px-4 py-2",
        sm: "min-h-9 rounded-md px-3 text-xs",
        lg: "min-h-12 rounded-md px-6 text-sm uppercase tracking-wider",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
