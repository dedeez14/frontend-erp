import { SimpleTable } from "@/components/ui/simple-table";

type Quotation = {
    quoNo: string;
    date: string;
    customer: string;
    items: number;
    total: number;
    status: "Draft" | "Sent" | "Accepted" | "Rejected";
};

const rows: Quotation[] = [
    { quoNo: "QUO-24001", date: "2025-09-10", customer: "PT Nusantara Jaya", items: 3, total: 5200000, status: "Sent" },
    { quoNo: "QUO-24002", date: "2025-09-11", customer: "CV Sumber Makmur", items: 5, total: 8500000, status: "Accepted" },
    { quoNo: "QUO-24003", date: "2025-09-12", customer: "UD Maju Terus", items: 2, total: 1900000, status: "Rejected" },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Penawaran (Quotation)</h1>
            <SimpleTable
                columns={[
                    { key: "quoNo", header: "No. Quotation" },
                    { key: "date", header: "Tanggal" },
                    { key: "customer", header: "Customer" },
                    { key: "items", header: "Item" },
                    { key: "total", header: "Total", render: (r: Quotation) => toIDR(r.total) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
