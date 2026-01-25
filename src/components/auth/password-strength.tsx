import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export function PasswordStrength({ password }: { password: string }) {
  const { t } = useTranslation();
  const getStrength = (
    pwd: string,
  ): { score: number; label: string; color: string } => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 1, label: t("register.password-weak"), color: "bg-red-500" };
    if (score <= 2) return { score: 2, label: t("register.password-fair"), color: "bg-orange-500" };
    if (score <= 3) return { score: 3, label: t("register.password-good"), color: "bg-yellow-500" };
    if (score <= 4) return { score: 4, label: t("register.password-strong"), color: "bg-teal-500" };
    return { score: 5, label: t("register.password-very-strong"), color: "bg-teal-600" };
  };

  const strength = getStrength(password);

  if (!password) return null;

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors",
              level <= strength.score ? strength.color : "bg-slate-200",
            )}
          />
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Password strength: <span className="font-medium">{strength.label}</span>
      </p>
    </div>
  );
}
