import { AlertCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { FormErrorAlertProps } from "@/types"

export function FormErrorAlert({ message, onDismiss, className }: FormErrorAlertProps) {
  if (!message) return null

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
        className
      )}
      role="alert"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
      <p className="flex-1 font-medium">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded p-0.5 text-red-500 hover:bg-red-100 hover:text-red-700 transition-colors"
          aria-label="Dismiss error"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
