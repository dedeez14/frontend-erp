import { SimpleTable } from "@/components/ui/simple-table";

type Payment = {
    payNo: string;
    date: string;
    supplier: string;
    method: "Transfer" | "Giro" | "Cash";
    refInvoice: string;
    amount: number;
    status: "Draft" | "Cleared" | "Rejected";
};

const rows: Payment[] = [
    { payNo: "PAY-2408001", date: "2025-09-15", supplier: "CV Sumber Makmur", method: "Transfer", refInvoice: "AP-2410002", amount: 6000000, status: "Cleared" },
    { payNo: "PAY-2408002", date: "2025-09-16", supplier: "PT Elektronik Jaya", method: "Cash", refInvoice: "AP-2410001", amount: 2000000, status: "Draft" },
    { payNo: "PAY-2408003", date: "2025-09-17", supplier: "UD Maju Terus", method: "Giro", refInvoice: "AP-2410003", amount: 2100000, status: "Rejected" },
];

export default function Page() {
    const toIDR = (n: number) =>
        new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Pembayaran</h1>
            <SimpleTable
                columns={[
                    { key: "payNo", header: "No. Bayar" },
                    { key: "date", header: "Tanggal" },
                    { key: "supplier", header: "Supplier" },
                    { key: "method", header: "Metode" },
                    { key: "refInvoice", header: "Ref. Invoice" },
                    { key: "amount", header: "Jumlah", render: (r: Payment) => <span className="font-medium">{toIDR(r.amount)}</span> },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: Payment) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Cleared" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Draft" ? "bg-gray-100 text-gray-600 border border-gray-200"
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
