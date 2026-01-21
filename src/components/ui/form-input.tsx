import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FormInputProps
  extends React.ComponentProps<"input"> {
  label?: string;
  error?: string;
}

export const FormInput = React.forwardRef<
  HTMLInputElement,
  FormInputProps
>(({ className, label, error, id, ...props }, ref) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <Label
          htmlFor={id}
          className="text-sm font-medium text-slate-700"
        >
          {label}
        </Label>
      )}
      <Input
        ref={ref}
        id={id}
        className={cn(
          "h-10 rounded-lg border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
          "focus-visible:border-teal-500 focus-visible:ring-teal-500/20",
          error &&
            "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20",
          className,
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
});
FormInput.displayName = "FormInput";
