import { SimpleTable } from "@/components/ui/simple-table";

type Transfer = {
    tfNo: string;
    date: string;
    fromWh: string;
    toWh: string;
    items: number;
    status: "Draft" | "In Transit" | "Received" | "Posted";
};

const rows: Transfer[] = [
    { tfNo: "TF-24021", date: "2025-09-12", fromWh: "WH-JKT", toWh: "WH-SBY", items: 25, status: "In Transit" },
    { tfNo: "TF-24022", date: "2025-09-13", fromWh: "WH-SBY", toWh: "WH-JKT", items: 10, status: "Received" },
    { tfNo: "TF-24023", date: "2025-09-14", fromWh: "WH-JKT", toWh: "WH-BDG", items: 8, status: "Draft" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Transfer Antar Gudang</h1>
            <SimpleTable
                columns={[
                    { key: "tfNo", header: "No. Transfer" },
                    { key: "date", header: "Tanggal" },
                    { key: "fromWh", header: "Dari Gudang" },
                    { key: "toWh", header: "Ke Gudang" },
                    { key: "items", header: "Item" },
                    {
                        key: "status", header: "Status", render: (r: Transfer) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Posted" || r.status === "Received" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "In Transit" ? "bg-amber-50 text-amber-700 border border-amber-200"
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
