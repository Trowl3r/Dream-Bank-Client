import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import {
  Button,
  type buttonVariants,
} from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TealButtonProps
  extends React.ComponentProps<"button">,
    Omit<VariantProps<typeof buttonVariants>, "variant"> {
  variant?: "solid" | "outline" | "ghost";
}

export const TealButton = React.forwardRef<
  HTMLButtonElement,
  TealButtonProps
>(
  (
    {
      className,
      variant = "solid",
      size = "default",
      children,
      ...props
    },
    ref,
  ) => {
    const variantStyles = {
      solid:
        "bg-teal-600 text-white hover:bg-teal-700 focus-visible:ring-teal-500/50",
      outline:
        "border-2 border-teal-600 text-teal-600 bg-transparent hover:bg-teal-50",
      ghost:
        "text-teal-600 bg-transparent hover:bg-teal-50",
    };

    return (
      <Button
        ref={ref}
        size={size}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {children}
      </Button>
    );
  },
);
TealButton.displayName = "TealButton";
