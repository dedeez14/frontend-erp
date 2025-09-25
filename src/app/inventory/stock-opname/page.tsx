import { SimpleTable } from "@/components/ui/simple-table";

type Opname = {
    soNo: string;
    date: string;
    warehouse: string;
    items: number;
    diffQty: number; // total selisih (+/-)
    status: "Draft" | "Submitted" | "Posted";
};

const rows: Opname[] = [
    { soNo: "SO-24001", date: "2025-09-14", warehouse: "WH-JKT", items: 120, diffQty: -3, status: "Submitted" },
    { soNo: "SO-24002", date: "2025-09-15", warehouse: "WH-SBY", items: 80, diffQty: 0, status: "Posted" },
    { soNo: "SO-24003", date: "2025-09-16", warehouse: "WH-BDG", items: 45, diffQty: 2, status: "Draft" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Stock Opname</h1>
            <SimpleTable
                columns={[
                    { key: "soNo", header: "No. SO" },
                    { key: "date", header: "Tanggal" },
                    { key: "warehouse", header: "Gudang" },
                    { key: "items", header: "Item Dihitung" },
                    { key: "diffQty", header: "Selisih Total" },
                    {
                        key: "status", header: "Status", render: (r: Opname) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Posted" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Submitted" ? "bg-blue-50 text-blue-700 border border-blue-200"
                                        : "bg-gray-100 text-gray-600 border border-gray-200"
                                }`}>{r.status}</span>
                        )
                    },
                ]}
                data={rows}
            />
        </div>
    );
}
