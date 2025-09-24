import { cn } from "@/lib/cn";

export function StatCard({ label, value, hint, className }: { label: string; value: string | number; hint?: string; className?: string }) {
    return (
        <div className={cn("rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:bg-gray-900 dark:border-gray-800", className)}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <div className="mt-1 text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">{value}</div>
            {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
        </div>
    );
}