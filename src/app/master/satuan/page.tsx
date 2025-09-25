import { SimpleTable } from "@/components/ui/simple-table";

type Unit = { code: string; name: string; symbol: string; precision: number; status: "Aktif" | "Nonaktif" };

const rows: Unit[] = [
    { code: "PCS", name: "Pieces", symbol: "pcs", precision: 0, status: "Aktif" },
    { code: "BOX", name: "Box", symbol: "box", precision: 0, status: "Aktif" },
    { code: "KG", name: "Kilogram", symbol: "kg", precision: 3, status: "Aktif" },
    { code: "L", name: "Liter", symbol: "L", precision: 3, status: "Aktif" },
    { code: "SET", name: "Set", symbol: "set", precision: 0, status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Satuan</h1>
                <p className="text-sm text-gray-600">Unit pengukuran untuk transaksi & stok.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    { key: "symbol", header: "Simbol" },
                    { key: "precision", header: "Presisi" },
                    {
                        key: "status", header: "Status", render: (r: Unit) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Aktif" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-gray-100 text-gray-600 border border-gray-200"}`}>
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
