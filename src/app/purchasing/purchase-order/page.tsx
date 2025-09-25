import { SimpleTable } from "@/components/ui/simple-table";

type PO = {
    poNo: string;
    date: string;
    supplier: string;
    prNo?: string;
    total: number;
    status: "Open" | "Partially Received" | "Closed" | "Canceled";
};

const rows: PO[] = [
    { poNo: "PO-2401001", date: "2025-09-05", supplier: "CV Sumber Makmur", prNo: "PR-240002", total: 12500000, status: "Open" },
    { poNo: "PO-2401002", date: "2025-09-06", supplier: "PT Logam Abadi", prNo: "PR-240004", total: 8200000, status: "Canceled" },
    { poNo: "PO-2401003", date: "2025-09-07", supplier: "PT Elektronik Jaya", prNo: "PR-240001", total: 4500000, status: "Partially Received" },
    { poNo: "PO-2401004", date: "2025-09-09", supplier: "UD Maju Terus", prNo: "PR-240003", total: 2100000, status: "Closed" },
];

export default function Page() {
    const toIDR = (n: number) =>
        new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Pesanan Pembelian (PO)</h1>
            <SimpleTable
                columns={[
                    { key: "poNo", header: "No. PO" },
                    { key: "date", header: "Tanggal" },
                    { key: "supplier", header: "Supplier" },
                    { key: "prNo", header: "No. PR" },
                    { key: "total", header: "Total", render: (r: PO) => <span className="font-medium">{toIDR(r.total)}</span> },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: PO) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Open" ? "bg-amber-50 text-amber-700 border border-amber-200"
                                    : r.status === "Partially Received" ? "bg-blue-50 text-blue-700 border border-blue-200"
                                        : r.status === "Closed" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : "bg-red-50 text-red-700 border border-red-200"
                                }`}>{r.status}</span>
                        ),
                    },
                ]}
                data={rows}
            />
        </div>
    );
}
