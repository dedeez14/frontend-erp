import { SimpleTable } from "@/components/ui/simple-table";

type PR = {
    prNo: string;
    date: string; // ISO
    requester: string;
    supplier?: string; // optional (belum ditentukan)
    items: number;
    status: "Draft" | "Submitted" | "Approved" | "Rejected";
};

const rows: PR[] = [
    { prNo: "PR-240001", date: "2025-09-01", requester: "Budi", supplier: "", items: 3, status: "Submitted" },
    { prNo: "PR-240002", date: "2025-09-02", requester: "Sari", supplier: "CV Sumber Makmur", items: 5, status: "Approved" },
    { prNo: "PR-240003", date: "2025-09-04", requester: "Joko", supplier: "", items: 2, status: "Draft" },
    { prNo: "PR-240004", date: "2025-09-07", requester: "Indah", supplier: "PT Logam Abadi", items: 4, status: "Rejected" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Permintaan Pembelian (PR)</h1>
            <SimpleTable
                columns={[
                    { key: "prNo", header: "No. PR" },
                    { key: "date", header: "Tanggal" },
                    { key: "requester", header: "Peminta" },
                    { key: "supplier", header: "Calon Supplier" },
                    { key: "items", header: "Item" },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: PR) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Approved" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Submitted" ? "bg-blue-50 text-blue-700 border border-blue-200"
                                        : r.status === "Rejected" ? "bg-red-50 text-red-700 border border-red-200"
                                            : "bg-gray-100 text-gray-600 border border-gray-200"
                                }`}>{r.status}</span>
                        ),
                    },
                ]}
                data={rows}
            />
        </div>
    );
}
