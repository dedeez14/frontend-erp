import { SimpleTable } from "@/components/ui/simple-table";

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

type InvRow = {
    product: string;
    warehouse: string;
    beginQty: number;
    inQty: number;
    outQty: number;
    endQty: number;
    unit: string;
    unitCost: number;
};

const rows: InvRow[] = [
    { product: "PRD-004 - Samsung S24", warehouse: "WH-JKT", beginQty: 5, inQty: 10, outQty: 4, endQty: 11, unit: "pcs", unitCost: 14_500_000 },
    { product: "PRD-007 - Mouse Logitech", warehouse: "WH-SBY", beginQty: 30, inQty: 20, outQty: 15, endQty: 35, unit: "pcs", unitCost: 250_000 },
];

const totalValue = rows.reduce((s, r) => s + r.endQty * r.unitCost, 0);

export default function Page() {
    return (
        <div className="space-y-5">
            <header>
                <h1 className="text-xl font-semibold">Laporan Inventory</h1>
                <p className="text-sm text-gray-600">Ringkasan per gudang.</p>
            </header>

            <div className="rounded-xl border bg-white p-3">
                <div className="text-xs text-gray-500">Total Nilai Persediaan (akhir)</div>
                <div className="text-lg font-semibold">{toIDR(totalValue)}</div>
            </div>

            <SimpleTable
                columns={[
                    { key: "product", header: "Produk" },
                    { key: "warehouse", header: "Gudang" },
                    { key: "beginQty", header: "Saldo Awal" },
                    { key: "inQty", header: "Masuk" },
                    { key: "outQty", header: "Keluar" },
                    { key: "endQty", header: "Saldo Akhir" },
                    { key: "unit", header: "Satuan" },
                    { key: "unitCost", header: "HPP/Unit", render: (r: InvRow) => toIDR(r.unitCost) },
                ]}
                data={rows}
            />
        </div>
    );
}
