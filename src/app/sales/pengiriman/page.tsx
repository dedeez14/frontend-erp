import { SimpleTable } from "@/components/ui/simple-table";

type DO = {
    doNo: string;
    date: string;
    soNo: string;
    customer: string;
    items: number;
    status: "Draft" | "Delivered" | "Posted";
};

const rows: DO[] = [
    { doNo: "DO-24001", date: "2025-09-13", soNo: "SO-24001", customer: "PT Nusantara Jaya", items: 2, status: "Delivered" },
    { doNo: "DO-24002", date: "2025-09-14", soNo: "SO-24002", customer: "CV Sumber Makmur", items: 3, status: "Posted" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Pengiriman Barang (DO)</h1>
            <SimpleTable
                columns={[
                    { key: "doNo", header: "No. DO" },
                    { key: "date", header: "Tanggal" },
                    { key: "soNo", header: "No. SO" },
                    { key: "customer", header: "Customer" },
                    { key: "items", header: "Item" },
                    { key: "status", header: "Status" },
                ]}
                data={rows}
            />
        </div>
    );
}
