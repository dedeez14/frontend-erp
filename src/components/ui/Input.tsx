import * as React from "react";
import { cn } from "@/lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, leading, trailing, error, ...props }, ref) => {
        return (
            <div className="space-y-1">
                <div className={cn("relative flex items-center", className)}>
                    {leading && <div className="absolute left-3 text-gray-400">{leading}</div>}
                    <input
                        ref={ref}
                        className={cn(
                            "w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400",
                            "focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500",
                            (leading ? "pl-9" : false),
                            (trailing ? "pr-9" : false),
                            "dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
                        )}
                        {...props}
                    />
                    {trailing && <div className="absolute right-3 text-gray-400">{trailing}</div>}
                </div>
                {error && <p className="text-xs text-red-600">{error}</p>}
            </div>
        );
    }
);
Input.displayName = "Input";