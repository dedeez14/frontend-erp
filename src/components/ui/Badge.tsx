import { cn } from "@/lib/cn";

export function Badge({
    children,
    color = "gray",
    className,
}: {
    children: React.ReactNode;
    color?: "gray" | "green" | "yellow" | "red" | "blue" | "purple";
    className?: string;
}) {
    const map: Record<string, string> = {
        gray: "bg-gray-100 text-gray-800 dark:bg-gray-800/60 dark:text-gray-200",
        green: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
        yellow: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
        red: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
        blue: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
        purple: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
    };
    return (
        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", map[color], className)}>
            {children}
        </span>
    );
}