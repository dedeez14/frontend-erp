import { SimpleTable } from "@/components/ui/simple-table";

type QC = {
    qcNo: string;
    date: string;
    ref: string; // referensi GRN / Transfer / Production
    product: string;
    inspected: number;
    passed: number;
    failed: number;
    result: "Pass" | "Partial" | "Fail";
    status: "Draft" | "Approved" | "Rejected";
};

const rows: QC[] = [
    { qcNo: "QC-24001", date: "2025-09-12", ref: "GRN-2405002", product: "PRD-005 - Printer Epson", inspected: 10, passed: 9, failed: 1, result: "Partial", status: "Approved" },
    { qcNo: "QC-24002", date: "2025-09-13", ref: "TF-24021", product: "PRD-007 - Mouse Logitech", inspected: 20, passed: 20, failed: 0, result: "Pass", status: "Approved" },
    { qcNo: "QC-24003", date: "2025-09-14", ref: "GRN-2405003", product: "PRD-004 - Samsung S24", inspected: 5, passed: 4, failed: 1, result: "Partial", status: "Draft" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Quality Control (QC)</h1>
            <SimpleTable
                columns={[
                    { key: "qcNo", header: "No. QC" },
                    { key: "date", header: "Tanggal" },
                    { key: "ref", header: "Referensi" },
                    { key: "product", header: "Produk" },
                    { key: "inspected", header: "Diperiksa" },
                    { key: "passed", header: "Lulus" },
                    { key: "failed", header: "Gagal" },
                    { key: "result", header: "Hasil" },
                    {
                        key: "status", header: "Status", render: (r: QC) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Approved" ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : r.status === "Rejected" ? "bg-red-50 text-red-700 border border-red-200"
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
