import { SimpleTable } from "@/components/ui/simple-table";

type Partner = {
    code: string;
    name: string;
    type: "Customer" | "Supplier";
    phone?: string;
    email?: string;
    taxId?: string; // NPWP
    city?: string;
    status: "Aktif" | "Nonaktif";
};

const rows: Partner[] = [
    { code: "CUST-001", name: "PT Nusantara Jaya", type: "Customer", phone: "021-5551234", email: "sales@nusantara.id", taxId: "01.234.567.8-999.000", city: "Jakarta", status: "Aktif" },
    { code: "SUP-001", name: "CV Sumber Makmur", type: "Supplier", phone: "031-7788123", email: "info@sumber.co.id", city: "Surabaya", status: "Aktif" },
    { code: "CUST-002", name: "UD Maju Terus", type: "Customer", phone: "022-884422", city: "Bandung", status: "Aktif" },
    { code: "SUP-002", name: "PT Logam Abadi", type: "Supplier", email: "contact@logam.co.id", city: "Bekasi", status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Partner (Customer & Supplier)</h1>
                <p className="text-sm text-gray-600">Master data relasi bisnis.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "code", header: "Kode" },
                    { key: "name", header: "Nama" },
                    {
                        key: "type", header: "Tipe", render: (r: Partner) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.type === "Customer" ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`}>
                                {r.type}
                            </span>
                        )
                    },
                    { key: "phone", header: "Telp/HP" },
                    { key: "email", header: "Email" },
                    { key: "city", header: "Kota" },
                    {
                        key: "status", header: "Status", render: (r: Partner) => (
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
