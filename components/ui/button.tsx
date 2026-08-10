import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default:
    "inline-flex items-center justify-center rounded-xl bg-elevated px-4 py-2 text-sm font-semibold text-copy-primary transition-colors hover:bg-subtle focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-canvas",
  outline:
    "inline-flex items-center justify-center rounded-xl border border-surface-border bg-transparent px-4 py-2 text-sm font-medium text-copy-primary transition-colors hover:border-subtle-border hover:bg-elevated focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-canvas",
  ghost:
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-copy-primary transition-colors hover:bg-elevated focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-canvas",
};

export type ButtonVariant = "default" | "outline" | "ghost";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants[variant], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
