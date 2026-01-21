"use client";

import type * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FormCheckboxProps {
  id?: string;
  label: React.ReactNode;
  error?: string;
  checked?: boolean;
  onChange?: (e: { target: { checked: boolean } }) => void;
  className?: string;
  disabled?: boolean;
}

export function FormCheckbox({
  id,
  label,
  error,
  checked,
  onChange,
  className,
  disabled,
}: FormCheckboxProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(checkedState: boolean) =>
            onChange?.({
              target: { checked: checkedState === true },
            })
          }
          disabled={disabled}
          className={cn(
            "mt-0.5 h-5 w-5 rounded border-2 border-slate-300",
            "data-[state=checked]:border-teal-600 data-[state=checked]:bg-teal-600",
            "focus-visible:ring-teal-500/20",
            error && "border-red-500",
            className,
          )}
        />
        <Label
          htmlFor={id}
          className="cursor-pointer text-sm font-normal text-slate-600"
        >
          {label}
        </Label>
      </div>
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
