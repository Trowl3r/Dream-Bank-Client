import type { DashboardActionProps } from "@/types";

export default function Action({ onClick, icon, label }: DashboardActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60 transition-all hover:shadow-md hover:ring-teal-300 sm:p-6"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 transition-transform group-hover:scale-105 sm:h-14 sm:w-14">
        {icon}
      </div>
      <span className="text-sm font-semibold text-slate-700 sm:text-base">
        {label}
      </span>
    </button>
  );
}
