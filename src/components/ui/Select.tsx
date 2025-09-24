import * as React from "react";
import { cn } from "@/lib/cn";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, children, error, ...props }, ref) => (
        <div className="space-y-1">
            <select
                ref={ref}
                className={cn(
                    "w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900",
                    "focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500",
                    "dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100",
                    className
                )}
                {...props}
            >
                {children}
            </select>
            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    )
);
Select.displayName = "Select";