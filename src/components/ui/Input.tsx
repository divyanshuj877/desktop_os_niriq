import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-9 w-full rounded-md border border-border bg-white px-3 text-sm text-text-primary placeholder:text-text-secondary transition-colors duration-150 focus-visible:border-accent",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
