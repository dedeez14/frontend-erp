import { SimpleTable } from "@/components/ui/simple-table";

type StockCard = {
    date: string;     // ISO
    product: string;  // kode - nama
    warehouse: string;
    location?: string;
    ref: string;      // referensi dokumen
    inQty: number;
    outQty: number;
    balance: number;  // saldo setelah transaksi
    unit: string;
    unitCost: number; // optional, nilai persediaan per unit
};

const rows: StockCard[] = [
    { date: "2025-09-10", product: "PRD-004 - Samsung S24", warehouse: "WH-JKT", location: "Rak A-01", ref: "GRN-2405002", inQty: 10, outQty: 0, balance: 10, unit: "pcs", unitCost: 14500000 },
    { date: "2025-09-12", product: "PRD-004 - Samsung S24", warehouse: "WH-JKT", location: "Rak A-01", ref: "DO-12001", inQty: 0, outQty: 3, balance: 7, unit: "pcs", unitCost: 14500000 },
    { date: "2025-09-13", product: "PRD-004 - Samsung S24", warehouse: "WH-JKT", location: "Rak A-01", ref: "ADJ-1001", inQty: 0, outQty: 1, balance: 6, unit: "pcs", unitCost: 14500000 },
];

const toIDR = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function Page() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Kartu Stok</h1>
            <SimpleTable
                columns={[
                    { key: "date", header: "Tanggal" },
                    { key: "product", header: "Produk" },
                    { key: "warehouse", header: "Gudang" },
                    { key: "location", header: "Lokasi" },
                    { key: "ref", header: "Referensi" },
                    { key: "inQty", header: "Masuk" },
                    { key: "outQty", header: "Keluar" },
                    { key: "balance", header: "Saldo" },
                    { key: "unit", header: "Satuan" },
                    { key: "unitCost", header: "HPP/Unit", render: (r: StockCard) => toIDR(r.unitCost) },
                ]}
                data={rows}
            />
        </div>
    );
}
