import { SimpleTable } from "@/components/ui/simple-table";

type Category = { code: string; name: string; description?: string; status: "Aktif" | "Nonaktif" };

const rows: Category[] = [
    { code: "CAT-EL", name: "Elektronik", description: "Gadget, perangkat elektronik", status: "Aktif" },
    { code: "CAT-FUR", name: "Furniture", description: "Meja, kursi, lemari", status: "Aktif" },
    { code: "CAT-STA", name: "ATK", description: "Alat tulis kantor", status: "Aktif" },
    { code: "CAT-APP", name: "Apparel", description: "Pakaian & aksesoris", status: "Aktif" },
    { code: "CAT-OTH", name: "Lainnya", description: "", status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Kategori Produk</h1>
                <p className="text-sm text-gray-600">Daftar kategori untuk pengelompokan produk.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    { key: "description", header: "Deskripsi" },
                    {
                        key: "status", header: "Status", render: (r: Category) => (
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
