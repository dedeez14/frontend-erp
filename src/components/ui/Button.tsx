import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";


const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed",
    {
        variants: {
            variant: {
                solid: "bg-emerald-600 text-white hover:bg-emerald-700 border-transparent",
                outline: "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-transparent dark:text-gray-100 dark:border-gray-700",
                ghost: "bg-transparent text-emerald-700 hover:bg-emerald-50 dark:hover:bg-gray-800 dark:text-emerald-300",
                danger: "bg-red-600 text-white hover:bg-red-700 border-transparent",
            },
            size: {
                sm: "h-8 px-3",
                md: "h-10 px-4",
                lg: "h-12 px-5 text-base",
            },
        },
        defaultVariants: {
            variant: "solid",
            size: "md",
        },
    }
);


export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> { }


export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
        );
    }
);
Button.displayName = "Button";