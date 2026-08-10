import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScrollAreaProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export function ScrollArea({ className, children, ...props }: ScrollAreaProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-surface-border bg-surface",
        className
      )}
      {...props}
    >
      <div className="h-full overflow-auto px-4 py-4">{children}</div>
    </div>
  );
}
