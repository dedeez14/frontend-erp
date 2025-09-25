import { SimpleTable } from "@/components/ui/simple-table";

type APInv = {
    invNo: string;
    date: string;
    supplier: string;
    grnNo?: string;
    amount: number;
    status: "Unpaid" | "Partially Paid" | "Paid" | "Voided";
};

const rows: APInv[] = [
    { invNo: "AP-2410001", date: "2025-09-12", supplier: "PT Elektronik Jaya", grnNo: "GRN-2405001", amount: 4300000, status: "Unpaid" },
    { invNo: "AP-2410002", date: "2025-09-12", supplier: "CV Sumber Makmur", grnNo: "GRN-2405002", amount: 12500000, status: "Partially Paid" },
    { invNo: "AP-2410003", date: "2025-09-13", supplier: "UD Maju Terus", grnNo: "GRN-2405003", amount: 2100000, status: "Paid" },
    { invNo: "AP-2410004", date: "2025-09-14", supplier: "PT Logam Abadi", amount: 8200000, status: "Voided" },
];

export default function Page() {
    const toIDR = (n: number) =>
        new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Invoice Pembelian (AP)</h1>
            <SimpleTable
                columns={[
                    { key: "invNo", header: "No. Invoice" },
                    { key: "date", header: "Tanggal" },
                    { key: "supplier", header: "Supplier" },
                    { key: "grnNo", header: "No. GRN" },
                    { key: "amount", header: "Nilai", render: (r: APInv) => <span className="font-medium">{toIDR(r.amount)}</span> },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: APInv) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Paid" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Partially Paid" ? "bg-blue-50 text-blue-700 border border-blue-200"
                                        : r.status === "Unpaid" ? "bg-amber-50 text-amber-700 border border-amber-200"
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
