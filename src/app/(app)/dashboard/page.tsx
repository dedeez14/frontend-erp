import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, type Column } from "@/components/DataTable";
import { EmptyState } from "@/components/EmptyState";

export default function DashboardPage() {
    type Row = { id: number; nomor: string; pelanggan: string; total: number };
    const columns: Column<Row>[] = [
        { key: "nomor", header: "No. Invoice" },
        { key: "pelanggan", header: "Pelanggan" },
        { key: "total", header: "Total", align: "right", render: (r) => r.total.toLocaleString("id-ID") },
    ];

    const rows: Row[] = [];

    return (
        <div className="p-4">
            <PageHeader title="Dashboard" subtitle="Ringkasan performa & aktivitas" />

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <StatCard label="Penjualan Bulan Ini" value="Rp 128.500.000" hint="+12% vs bulan lalu" />
                <StatCard label="Piutang" value="Rp 54.200.000" />
                <StatCard label="PO Menunggu" value={8} />
            </div>

            <div className="mt-6">
                <h2 className="mb-2 text-sm font-semibold text-gray-700">Invoice Terbaru</h2>
                <DataTable columns={columns} data={rows} empty={<EmptyState title="Belum ada invoice" description="Buat invoice pertama Anda." />} />
            </div>
        </div>
    );
}