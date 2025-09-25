import { SimpleTable } from "@/components/ui/simple-table";

type Tax = { code: string; name: string; ratePct: number; type: "PPN" | "PPh" | "Lainnya"; inclusive: boolean; status: "Aktif" | "Nonaktif" };

const rows: Tax[] = [
    { code: "PPN11", name: "PPN 11%", ratePct: 11, type: "PPN", inclusive: false, status: "Aktif" },
    { code: "PPH23", name: "PPh 23 2%", ratePct: 2, type: "PPh", inclusive: false, status: "Aktif" },
    { code: "PPNINC", name: "PPN 11% (Inclusive)", ratePct: 11, type: "PPN", inclusive: true, status: "Aktif" },
    { code: "NON", name: "Non Pajak", ratePct: 0, type: "Lainnya", inclusive: false, status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Pajak</h1>
                <p className="text-sm text-gray-600">Kode pajak & tarif yang digunakan.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    { key: "type", header: "Jenis" },
                    { key: "ratePct", header: "Tarif", render: (r: Tax) => <>{r.ratePct}%</> },
                    {
                        key: "inclusive", header: "Inclusive?", render: (r: Tax) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.inclusive ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-gray-100 text-gray-600 border border-gray-200"}`}>
                                {r.inclusive ? "Ya" : "Tidak"}
                            </span>
                        )
                    },
                    {
                        key: "status", header: "Status", render: (r: Tax) => (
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
