import { SimpleTable } from "@/components/ui/simple-table";

type ARInv = {
    invNo: string;
    date: string;
    doNo: string;
    customer: string;
    total: number;
    status: "Unpaid" | "Partially Paid" | "Paid" | "Voided";
};

const rows: ARInv[] = [
    { invNo: "AR-24001", date: "2025-09-14", doNo: "DO-24001", customer: "PT Nusantara Jaya", total: 5200000, status: "Unpaid" },
    { invNo: "AR-24002", date: "2025-09-15", doNo: "DO-24002", customer: "CV Sumber Makmur", total: 8500000, status: "Paid" },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Invoice Penjualan (AR)</h1>
            <SimpleTable
                columns={[
                    { key: "invNo", header: "No. Invoice" },
                    { key: "date", header: "Tanggal" },
                    { key: "doNo", header: "No. DO" },
                    { key: "customer", header: "Customer" },
                    { key: "total", header: "Total", render: (r: ARInv) => toIDR(r.total) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
