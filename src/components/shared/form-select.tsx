import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

export interface FormSelectOption {
  value: string
  label: string
}

export interface FormSelectProps {
  id?: string
  label?: string
  error?: string
  value?: string
  onChange?: (e: { target: { value: string } }) => void
  options: FormSelectOption[]
  placeholder?: string
  className?: string
  disabled?: boolean
}

export function FormSelect({
  id,
  label,
  error,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className,
  disabled,
}: FormSelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <Label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </Label>
      )}
      <Select
        value={value}
        onValueChange={(newValue: string) => onChange?.({ target: { value: newValue } })}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className={cn(
            "h-10 w-full rounded-lg border-slate-200 bg-white text-slate-900",
            "focus:border-teal-500 focus:ring-teal-500/20",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="bg-white border-slate-200">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="text-slate-900 focus:bg-teal-50 focus:text-teal-900"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
