import { SimpleTable } from "@/components/ui/simple-table";

type SalesReturn = {
    rtvNo: string;
    date: string;
    customer: string;
    refDO?: string;
    items: number;
    amount: number;
    status: "Draft" | "Submitted" | "Posted";
};

const rows: SalesReturn[] = [
    { rtvNo: "RTV-24001", date: "2025-09-18", customer: "PT Nusantara Jaya", refDO: "DO-24001", items: 1, amount: 1000000, status: "Submitted" },
    { rtvNo: "RTV-24002", date: "2025-09-19", customer: "CV Sumber Makmur", refDO: "DO-24002", items: 2, amount: 2000000, status: "Posted" },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Retur Penjualan</h1>
            <SimpleTable
                columns={[
                    { key: "rtvNo", header: "No. Retur" },
                    { key: "date", header: "Tanggal" },
                    { key: "customer", header: "Customer" },
                    { key: "refDO", header: "Ref. DO" },
                    { key: "items", header: "Item" },
                    { key: "amount", header: "Nilai", render: (r: SalesReturn) => toIDR(r.amount) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
