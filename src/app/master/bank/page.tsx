import { SimpleTable } from "@/components/ui/simple-table";

type Bank = { bankName: string; accountName: string; accountNumber: string; branch?: string; currency: "IDR" | "USD"; status: "Aktif" | "Nonaktif" };

const rows: Bank[] = [
    { bankName: "BCA", accountName: "PT Nusantara Jaya", accountNumber: "1234567890", branch: "KCU Thamrin", currency: "IDR", status: "Aktif" },
    { bankName: "Mandiri", accountName: "PT Nusantara Jaya", accountNumber: "9876543210", branch: "KCP Bekasi", currency: "IDR", status: "Aktif" },
    { bankName: "HSBC", accountName: "PT Nusantara Jaya", accountNumber: "0011223344", currency: "USD", status: "Nonaktif" },
];

export default function Page() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-xl font-semibold">Akun Bank</h1>
                <p className="text-sm text-gray-600">Rekening perusahaan untuk transaksi.</p>
            </header>
            <SimpleTable
                columns={[
                    { key: "bankName", header: "Bank" },
                    { key: "accountName", header: "Nama Rekening" },
                    { key: "accountNumber", header: "No. Rekening" },
                    { key: "branch", header: "Cabang" },
                    { key: "currency", header: "Mata Uang" },
                    {
                        key: "status", header: "Status", render: (r: Bank) => (
                            <span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === "Aktif" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-gray-100 text-gray-600 border border-gray-200"}`}>
                                {r.status}
                            </span>
                        )
                    },
                ]}
                data={rows}
            />
        </div>
    );
}
