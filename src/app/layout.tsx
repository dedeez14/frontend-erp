import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import type { NavItem } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "Project ERP",
  description: "Enterprise Resource Planning Dashboard",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },

  // Master Data
  {
    label: "Master Data",
    href: "/master",
    icon: "📂",
    children: [
      { label: "Produk", href: "/master/produk" },
      { label: "Kategori Produk", href: "/master/kategori" },
      { label: "Satuan", href: "/master/satuan" },
      { label: "Partner (Customer & Supplier)", href: "/master/partner" },
      { label: "Gudang", href: "/master/gudang" },
      { label: "Lokasi", href: "/master/lokasi" },
      { label: "Akun Bank", href: "/master/bank" },
      { label: "Pajak", href: "/master/pajak" },
    ],
  },

  // Pembelian
  {
    label: "Pembelian",
    href: "/purchasing",
    icon: "🛒",
    children: [
      { label: "Permintaan Pembelian (PR)", href: "/purchasing/purchase-request" },
      { label: "Pesanan Pembelian (PO)", href: "/purchasing/purchase-order" },
      { label: "Penerimaan Barang (GRN)", href: "/purchasing/grn" },
      { label: "Invoice Pembelian (AP)", href: "/purchasing/invoice" },
      { label: "Pembayaran", href: "/purchasing/payment" },
      { label: "Retur Pembelian", href: "/purchasing/return" },
    ],
  },

  // Inventory
  {
    label: "Inventory",
    href: "/inventory",
    icon: "📦",
    children: [
      { label: "Kartu Stok", href: "/inventory/kartu-stok" },
      { label: "Mutasi Barang", href: "/inventory/mutasi-barang" },
      { label: "Stock Opname", href: "/inventory/stock-opname" },
      { label: "Transfer Antar Gudang", href: "/inventory/transfer-antar-gudang" },
      { label: "Quality Control (QC)", href: "/inventory/quality-control" },
    ],
  },

  // Penjualan
  {
    label: "Penjualan",
    href: "/sales",
    icon: "💰",
    children: [
      { label: "Penawaran (Quotation)", href: "/sales/penawaran" },
      { label: "Pesanan Penjualan (SO)", href: "/sales/pesanan" },
      { label: "Pengiriman Barang (DO)", href: "/sales/pengiriman" },
      { label: "Invoice Penjualan (AR)", href: "/sales/invoice" },
      { label: "Penerimaan Pembayaran", href: "/sales/pembayaran" },
      { label: "Retur Penjualan", href: "/sales/return" },
    ],
  },

  // Laporan
  {
    label: "Laporan",
    href: "/reports",
    icon: "📊",
    children: [
      { label: "Laporan Penjualan", href: "/reports/sales" },
      { label: "Laporan Pembelian", href: "/reports/purchases" },
      { label: "Laporan Inventory", href: "/reports/inventory" },
      { label: "Laporan Keuangan", href: "/reports/finance" },
    ],
  },

  // Settings & Users
  { label: "Users", href: "/users" },
  { label: "Roles", href: "/roles" },
  { label: "Permissions", href: "/permissions" },
  { label: "Settings", href: "/settings" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppShell items={navItems}>{children}</AppShell>
      </body>
    </html>
  );
}
