import { SimpleTable } from "@/components/ui/simple-table";

type Receipt = {
    rcptNo: string;
    date: string;
    customer: string;
    method: "Transfer" | "Cash" | "Giro";
    refInv: string;
    amount: number;
    status: "Draft" | "Cleared" | "Rejected";
};

const rows: Receipt[] = [
    { rcptNo: "RCPT-24001", date: "2025-09-16", customer: "PT Nusantara Jaya", method: "Transfer", refInv: "AR-24001", amount: 3000000, status: "Cleared" },
    { rcptNo: "RCPT-24002", date: "2025-09-17", customer: "CV Sumber Makmur", method: "Cash", refInv: "AR-24002", amount: 8500000, status: "Cleared" },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Penerimaan Pembayaran</h1>
            <SimpleTable
                columns={[
                    { key: "rcptNo", header: "No. Kwitansi" },
                    { key: "date", header: "Tanggal" },
                    { key: "customer", header: "Customer" },
                    { key: "method", header: "Metode" },
                    { key: "refInv", header: "Ref. Invoice" },
                    { key: "amount", header: "Jumlah", render: (r: Receipt) => toIDR(r.amount) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
