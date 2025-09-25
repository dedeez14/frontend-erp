import { SimpleTable } from "@/components/ui/simple-table";

type Mutation = {
    mutNo: string;
    date: string;
    product: string;
    fromWh: string;
    fromLoc?: string;
    toWh: string;
    toLoc?: string;
    qty: number;
    unit: string;
    reason: "Replenish" | "Relokasi" | "Koreksi";
    status: "Draft" | "Posted";
};

const rows: Mutation[] = [
    { mutNo: "MUT-24001", date: "2025-09-12", product: "PRD-007 - Mouse Logitech", fromWh: "WH-JKT", fromLoc: "BIN-01", toWh: "WH-SBY", toLoc: "RACK-A2", qty: 20, unit: "pcs", reason: "Replenish", status: "Posted" },
    { mutNo: "MUT-24002", date: "2025-09-13", product: "PRD-004 - Samsung S24", fromWh: "WH-JKT", fromLoc: "RACK-A1", toWh: "WH-JKT", toLoc: "RACK-B1", qty: 2, unit: "pcs", reason: "Relokasi", status: "Draft" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Mutasi Barang</h1>
            <SimpleTable
                columns={[
                    { key: "mutNo", header: "No. Mutasi" },
                    { key: "date", header: "Tanggal" },
                    { key: "product", header: "Produk" },
                    { key: "fromWh", header: "Dari Gudang" },
                    { key: "fromLoc", header: "Dari Lokasi" },
                    { key: "toWh", header: "Ke Gudang" },
                    { key: "toLoc", header: "Ke Lokasi" },
                    { key: "qty", header: "Qty" },
                    { key: "unit", header: "Satuan" },
                    { key: "reason", header: "Alasan" },
                    {
                        key: "status", header: "Status", render: (r: Mutation) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Posted" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-gray-100 text-gray-600 border border-gray-200"}`}>
                                {r.status}
                            </span>
                        )
                    },
                ]}
                data={rows}
            />
        </div>
    );
}
