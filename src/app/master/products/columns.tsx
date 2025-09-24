"use client";

import { ColumnDef } from "@tanstack/react-table";

export type Product = {
    id: number;
    code: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: string;
};

export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: "code",
        header: "Kode Produk",
        cell: ({ row }) => <span className="font-medium">{row.original.code}</span>,
    },
    {
        accessorKey: "name",
        header: "Nama Produk",
    },
    {
        accessorKey: "category",
        header: "Kategori",
    },
    {
        accessorKey: "price",
        header: "Harga",
        cell: ({ row }) => (
            <span>
                Rp {row.original.price.toLocaleString("id-ID")}
            </span>
        ),
    },
    {
        accessorKey: "stock",
        header: "Stok",
        cell: ({ row }) => (
            <span
                className={`${row.original.stock <= 10 ? "text-red-600 font-semibold" : ""
                    }`}
            >
                {row.original.stock}
            </span>
        ),
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
            <span
                className={`px-2 py-1 rounded-md text-xs font-medium ${row.original.status === "Aktif"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
            >
                {row.original.status}
            </span>
        ),
    },
];
