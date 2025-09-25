import { SimpleTable } from "@/components/ui/simple-table";

type SO = {
    soNo: string;
    date: string;
    customer: string;
    quoNo?: string;
    total: number;
    status: "Open" | "Partially Delivered" | "Closed" | "Canceled";
};

const rows: SO[] = [
    { soNo: "SO-24001", date: "2025-09-11", customer: "PT Nusantara Jaya", quoNo: "QUO-24001", total: 5200000, status: "Open" },
    { soNo: "SO-24002", date: "2025-09-12", customer: "CV Sumber Makmur", quoNo: "QUO-24002", total: 8500000, status: "Closed" },
    { soNo: "SO-24003", date: "2025-09-13", customer: "UD Maju Terus", quoNo: "QUO-24003", total: 1900000, status: "Canceled" },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Pesanan Penjualan (SO)</h1>
            <SimpleTable
                columns={[
                    { key: "soNo", header: "No. SO" },
                    { key: "date", header: "Tanggal" },
                    { key: "customer", header: "Customer" },
                    { key: "quoNo", header: "Ref. Quotation" },
                    { key: "total", header: "Total", render: (r: SO) => toIDR(r.total) },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
