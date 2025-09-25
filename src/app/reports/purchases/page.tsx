import { SimpleTable } from "@/components/ui/simple-table";

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

type PurchaseRow = {
    date: string;
    docNo: string;     // PO/GRN/AP
    supplier: string;
    qty: number;
    amount: number;
    status: "Open" | "Received" | "Paid" | "Canceled";
};

const rows: PurchaseRow[] = [
    { date: "2025-09-12", docNo: "GRN-2405002", supplier: "CV Sumber Makmur", qty: 5, amount: 12_500_000, status: "Received" },
    { date: "2025-09-12", docNo: "AP-2410001", supplier: "PT Elektronik Jaya", qty: 3, amount: 4_300_000, status: "Open" },
    { date: "2025-09-06", docNo: "PO-2401002", supplier: "PT Logam Abadi", qty: 2, amount: 8_200_000, status: "Canceled" },
];

const totalQty = rows.reduce((s, r) => s + r.qty, 0);
const totalAmt = rows.reduce((s, r) => s + r.amount, 0);

export default function Page() {
    return (
        <div className="space-y-5">
            <header>
                <h1 className="text-xl font-semibold">Laporan Pembelian</h1>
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
                    { key: "supplier", header: "Supplier" },
                    { key: "qty", header: "Qty" },
                    { key: "amount", header: "Nilai", render: (r: PurchaseRow) => toIDR(r.amount) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
