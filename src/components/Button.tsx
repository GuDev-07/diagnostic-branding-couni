import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-light disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-forest text-white hover:bg-forest-light shadow-md hover:shadow-lg": variant === "primary",
            "bg-black text-white hover:bg-gray-800 shadow-md": variant === "secondary",
            "border-2 border-forest text-forest hover:bg-forest/5": variant === "outline",
            "hover:bg-forest/10 text-forest": variant === "ghost",
            "h-9 px-4 text-sm": size === "sm",
            "h-12 px-8 text-base tracking-wide": size === "md",
            "h-14 px-10 text-lg tracking-wide": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
