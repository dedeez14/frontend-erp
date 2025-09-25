import { SimpleTable } from "@/components/ui/simple-table";

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

type SalesRow = {
    date: string;
    docNo: string;      // SO/DO/AR
    customer: string;
    qty: number;
    amount: number;
    status: "Draft" | "Open" | "Paid" | "Voided";
};

const rows: SalesRow[] = [
    { date: "2025-09-14", docNo: "AR-24002", customer: "CV Sumber Makmur", qty: 3, amount: 8_500_000, status: "Paid" },
    { date: "2025-09-13", docNo: "DO-24001", customer: "PT Nusantara Jaya", qty: 2, amount: 5_200_000, status: "Open" },
    { date: "2025-09-12", docNo: "SO-24003", customer: "UD Maju Terus", qty: 1, amount: 1_900_000, status: "Voided" },
];

const totalQty = rows.reduce((s, r) => s + r.qty, 0);
const totalAmt = rows.reduce((s, r) => s + r.amount, 0);

export default function Page() {
    return (
        <div className="space-y-5">
            <header>
                <h1 className="text-xl font-semibold">Laporan Penjualan</h1>
                <p className="text-sm text-gray-600">Periode contoh: 01–30 Sep 2025</p>
            </header>

            <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Total Dokumen</div>
                    <div className="text-lg font-semibold">{rows.length}</div>
                </div>
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Total Qty</div>
                    <div className="text-lg font-semibold">{totalQty}</div>
                </div>
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Total Nilai</div>
                    <div className="text-lg font-semibold">{toIDR(totalAmt)}</div>
                </div>
            </div>

            <SimpleTable
                columns={[
                    { key: "date", header: "Tanggal" },
                    { key: "docNo", header: "No. Dokumen" },
                    { key: "customer", header: "Customer" },
                    { key: "qty", header: "Qty" },
                    { key: "amount", header: "Nilai", render: (r: SalesRow) => toIDR(r.amount) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
