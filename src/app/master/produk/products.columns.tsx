"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import type { ProductDetail } from "@/lib/dummyjson";

export function makeColumns(opts: {
    onEdit: (p: ProductDetail) => void;
    onDelete: (p: ProductDetail) => void;
}): ColumnDef<ProductDetail>[] {
    return [
        {
            accessorKey: "title",
            header: "Nama",
            cell: ({ row }) => {
                const p = row.original;
                return (
                    <div className="flex items-center gap-3">
                        <div className="size-10 overflow-hidden rounded-md border bg-gray-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {p.thumbnail ? <img src={p.thumbnail} alt={p.title} className="h-full w-full object-cover" /> : null}
                        </div>
                        <div className="min-w-0">
                            <div className="truncate font-medium">{p.title}</div>
                            <div className="truncate text-xs text-gray-500">#{p.category}</div>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: "price",
            header: "Harga",
            cell: ({ row }) => <>Rp {row.original.price.toLocaleString("id-ID")}</>,
        },
        { accessorKey: "stock", header: "Stok" },
        {
            id: "actions",
            header: () => <span className="sr-only">Aksi</span>,
            cell: ({ row }) => {
                const p = row.original;
                return (
                    <div className="flex justify-end gap-2">
                        <Link
                            href={`/master/products/${p.id}`}
                            className="rounded-md border px-2.5 py-1 text-xs hover:bg-gray-50"
                        >
                            View
                        </Link>
                        <button
                            onClick={() => opts.onEdit(p)}
                            className="rounded-md border px-2.5 py-1 text-xs hover:bg-gray-50"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => opts.onDelete(p)}
                            className="rounded-md border px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 border-red-200"
                        >
                            Hapus
                        </button>
                    </div>
                );
            },
            enableSorting: false,
        },
    ];
}
