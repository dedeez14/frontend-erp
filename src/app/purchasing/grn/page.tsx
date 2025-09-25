import { SimpleTable } from "@/components/ui/simple-table";

type GRN = {
    grnNo: string;
    date: string;
    supplier: string;
    poNo: string;
    items: number;
    status: "Draft" | "Received" | "Posted";
};

const rows: GRN[] = [
    { grnNo: "GRN-2405001", date: "2025-09-08", supplier: "PT Elektronik Jaya", poNo: "PO-2401003", items: 3, status: "Received" },
    { grnNo: "GRN-2405002", date: "2025-09-10", supplier: "CV Sumber Makmur", poNo: "PO-2401001", items: 5, status: "Posted" },
    { grnNo: "GRN-2405003", date: "2025-09-11", supplier: "UD Maju Terus", poNo: "PO-2401004", items: 2, status: "Draft" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Penerimaan Barang (GRN)</h1>
            <SimpleTable
                columns={[
                    { key: "grnNo", header: "No. GRN" },
                    { key: "date", header: "Tanggal" },
                    { key: "supplier", header: "Supplier" },
                    { key: "poNo", header: "No. PO" },
                    { key: "items", header: "Item" },
                    {
                        key: "status",
                        header: "Status",
                        render: (r: GRN) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Posted" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Received" ? "bg-blue-50 text-blue-700 border border-blue-200"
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
