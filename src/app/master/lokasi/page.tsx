import { SimpleTable } from "@/components/ui/simple-table";

type Location = { code: string; name: string; warehouseCode: string; type: "RACK" | "BIN" | "AREA"; status: "Aktif" | "Nonaktif" };

const rows: Location[] = [
    { code: "LOC-JKT-A01", name: "Rak A-01", warehouseCode: "WH-JKT", type: "RACK", status: "Aktif" },
    { code: "LOC-JKT-BIN1", name: "Bin 1", warehouseCode: "WH-JKT", type: "BIN", status: "Aktif" },
    { code: "LOC-SBY-A02", name: "Rak A-02", warehouseCode: "WH-SBY", type: "RACK", status: "Aktif" },
    { code: "LOC-SBY-AREA", name: "Area QC", warehouseCode: "WH-SBY", type: "AREA", status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Lokasi</h1>
                <p className="text-sm text-gray-600">Sub-lokasi penyimpanan per gudang.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    { key: "warehouseCode", header: "Gudang" },
                    { key: "type", header: "Tipe" },
                    {
                        key: "status", header: "Status", render: (r: Location) => (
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
