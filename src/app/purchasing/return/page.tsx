import { SimpleTable } from "@/components/ui/simple-table";

type PurchaseReturn = {
    rtvNo: string;
    date: string;
    supplier: string;
    refGRN?: string;
    items: number;
    amount: number;
    status: "Draft" | "Submitted" | "Posted";
};

const rows: PurchaseReturn[] = [
    { rtvNo: "RTV-2403001", date: "2025-09-18", supplier: "PT Elektronik Jaya", refGRN: "GRN-2405001", items: 1, amount: 350000, status: "Submitted" },
    { rtvNo: "RTV-2403002", date: "2025-09-19", supplier: "CV Sumber Makmur", refGRN: "GRN-2405002", items: 2, amount: 900000, status: "Posted" },
    { rtvNo: "RTV-2403003", date: "2025-09-20", supplier: "UD Maju Terus", items: 1, amount: 150000, status: "Draft" },
];

export default function Page() {
    const toIDR = (n: number) =>
        new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Retur Pembelian</h1>
            <SimpleTable
                columns={[
                    { key: "rtvNo", header: "No. Retur" },
                    { key: "date", header: "Tanggal" },
                    { key: "supplier", header: "Supplier" },
                    { key: "refGRN", header: "Ref. GRN" },
                    { key: "items", header: "Item" },
                    { key: "amount", header: "Nilai", render: (r: PurchaseReturn) => <span className="font-medium">{toIDR(r.amount)}</span> },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: PurchaseReturn) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Posted" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Submitted" ? "bg-blue-50 text-blue-700 border border-blue-200"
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
