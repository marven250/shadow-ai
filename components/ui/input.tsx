import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-xl border border-surface-border bg-elevated px-3 py-2 text-sm text-copy-primary placeholder:text-copy-faint outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-accent-dim",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
