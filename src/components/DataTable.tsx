import * as React from "react";
import { Spinner } from "@/components/ui/Spinner";
import { Pagination, type PageInfo } from "@/components/ui/Pagination";
import { cn } from "@/lib/cn";

export type Column<T> = {
    key: keyof T | string;
    header: string;
    width?: string;
    align?: "left" | "right" | "center";
    render?: (row: T, index: number) => React.ReactNode;
};

export function DataTable<T extends { id?: string | number }>({
    columns,
    data,
    loading,
    pageInfo,
    onPageChange,
    empty,
    rowClassName,
}: {
    columns: Column<T>[];
    data: T[];
    loading?: boolean;
    pageInfo?: PageInfo;
    onPageChange?: (p: PageInfo) => void;
    empty?: React.ReactNode;
    rowClassName?: (row: T, index: number) => string | undefined;
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                    <thead className="bg-gray-50 dark:bg-gray-800/40">
                        <tr>
                            {columns.map((c) => (
                                <th key={String(c.key)} scope="col" className={cn("px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600", c.align === "right" && "text-right", c.align === "center" && "text-center")} style={{ width: c.width }}>
                                    {c.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-gray-500">
                                    <div className="inline-flex items-center gap-2"><Spinner /> Memuat…</div>
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-16 text-center text-sm text-gray-500">
                                    {empty ?? "Tidak ada data"}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, i) => (
                                <tr key={(row as any).id ?? i} className={cn("hover:bg-gray-50/70 dark:hover:bg-gray-800/50", rowClassName?.(row, i))}>
                                    {columns.map((c) => (
                                        <td key={String(c.key)} className={cn("px-4 py-3 text-sm text-gray-700 dark:text-gray-200", c.align === "right" && "text-right", c.align === "center" && "text-center")}>
                                            {c.render ? c.render(row, i) : String((row as any)[c.key as any] ?? "")}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {pageInfo && onPageChange && (
                <div className="border-t border-gray-200 p-3 dark:border-gray-800">
                    <Pagination info={pageInfo} onChange={onPageChange} />
                </div>
            )}
        </div>
    );
}