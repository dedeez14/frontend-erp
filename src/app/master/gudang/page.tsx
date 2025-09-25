import { SimpleTable } from "@/components/ui/simple-table";

type Warehouse = { code: string; name: string; address?: string; city?: string; isMain: boolean; status: "Aktif" | "Nonaktif" };

const rows: Warehouse[] = [
    { code: "WH-JKT", name: "Gudang Pusat Jakarta", address: "Jl. Merdeka 1", city: "Jakarta", isMain: true, status: "Aktif" },
    { code: "WH-SBY", name: "Gudang Timur", address: "Jl. Kenjeran 21", city: "Surabaya", isMain: false, status: "Aktif" },
    { code: "WH-BDG", name: "Gudang Barat", city: "Bandung", isMain: false, status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Gudang</h1>
                <p className="text-sm text-gray-600">Daftar lokasi penyimpanan utama & cabang.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    { key: "city", header: "Kota" },
                    { key: "address", header: "Alamat" },
                    {
                        key: "isMain", header: "Utama?", render: (r: Warehouse) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.isMain ? "bg-purple-50 text-purple-700 border border-purple-200" : "bg-gray-100 text-gray-600 border border-gray-200"}`}>
                                {r.isMain ? "Ya" : "Tidak"}
                            </span>
                        )
                    },
                    {
                        key: "status", header: "Status", render: (r: Warehouse) => (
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
