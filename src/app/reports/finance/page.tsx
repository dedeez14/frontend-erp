import { SimpleTable } from "@/components/ui/simple-table";

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

/* Ringkas: Profit & Loss (dummy) */
type PLRow = { account: string; amount: number };
const revenue: PLRow[] = [
    { account: "Penjualan Bersih", amount: 13_700_000 },
];
const cogs: PLRow[] = [
    { account: "Harga Pokok Penjualan", amount: 8_900_000 },
];
const opex: PLRow[] = [
    { account: "Biaya Operasional", amount: 1_200_000 },
];

const totalRevenue = revenue.reduce((s, r) => s + r.amount, 0);
const totalCOGS = cogs.reduce((s, r) => s + r.amount, 0);
const grossProfit = totalRevenue - totalCOGS;
const totalOpex = opex.reduce((s, r) => s + r.amount, 0);
const netProfit = grossProfit - totalOpex;

export default function Page() {
    return (
        <div className="space-y-5">
            <header>
                <h1 className="text-xl font-semibold">Laporan Keuangan</h1>
                <p className="text-sm text-gray-600">Ringkasan Laba Rugi (dummy).</p>
            </header>

            <div className="grid gap-3 sm:grid-cols-4">
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Pendapatan</div>
                    <div className="text-lg font-semibold">{toIDR(totalRevenue)}</div>
                </div>
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">HPP</div>
                    <div className="text-lg font-semibold">{toIDR(totalCOGS)}</div>
                </div>
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Laba Kotor</div>
                    <div className="text-lg font-semibold">{toIDR(grossProfit)}</div>
                </div>
                <div className="rounded-xl border bg-white p-3">
                    <div className="text-xs text-gray-500">Laba Bersih</div>
                    <div className="text-lg font-semibold">{toIDR(netProfit)}</div>
                </div>
            </div>

            <section className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-1 space-y-2">
                    <h2 className="text-sm font-semibold">Pendapatan</h2>
                    <SimpleTable
                        columns={[
                            { key: "account", header: "Akun" },
                            { key: "amount", header: "Jumlah", render: (r: PLRow) => toIDR(r.amount) },
                        ]}
                        data={revenue}
                    />
                </div>
                <div className="lg:col-span-1 space-y-2">
                    <h2 className="text-sm font-semibold">Harga Pokok Penjualan</h2>
                    <SimpleTable
                        columns={[
                            { key: "account", header: "Akun" },
                            { key: "amount", header: "Jumlah", render: (r: PLRow) => toIDR(r.amount) },
                        ]}
                        data={cogs}
                    />
                </div>
                <div className="lg:col-span-1 space-y-2">
                    <h2 className="text-sm font-semibold">Biaya Operasional</h2>
                    <SimpleTable
                        columns={[
                            { key: "account", header: "Akun" },
                            { key: "amount", header: "Jumlah", render: (r: PLRow) => toIDR(r.amount) },
                        ]}
                        data={opex}
                    />
                </div>
            </section>
        </div>
    );
}
