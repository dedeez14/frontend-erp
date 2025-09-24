"use client";

import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";

const dummyProducts = [
    {
        id: 1,
        code: "PRD-001",
        name: "Laptop Asus ROG",
        category: "Elektronik",
        price: 18500000,
        stock: 12,
        status: "Aktif",
    },
    {
        id: 2,
        code: "PRD-002",
        name: "Kursi Kantor Ergonomis",
        category: "Furniture",
        price: 2500000,
        stock: 45,
        status: "Aktif",
    },
    {
        id: 3,
        code: "PRD-003",
        name: "Meja Kayu Jati",
        category: "Furniture",
        price: 3500000,
        stock: 8,
        status: "Nonaktif",
    },
    {
        id: 4,
        code: "PRD-004",
        name: "Smartphone Samsung S24",
        category: "Elektronik",
        price: 14500000,
        stock: 25,
        status: "Aktif",
    },
    {
        id: 5,
        code: "PRD-005",
        name: "Printer Epson L3150",
        category: "Elektronik",
        price: 2900000,
        stock: 5,
        status: "Aktif",
    },
];

export default function ProductsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl font-semibold">Master Produk</h1>
                <p className="text-sm text-gray-600">
                    Daftar produk yang tersedia di sistem.
                </p>
            </div>
            <DataTable columns={columns} data={dummyProducts} />
        </div>
    );
}
