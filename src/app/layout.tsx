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
      { label: "Produk", href: "/master/products" },
      { label: "Kategori Produk", href: "/master/categories" },
      { label: "Satuan", href: "/master/units" },
      { label: "Partner (Customer & Supplier)", href: "/master/partners" },
      { label: "Gudang", href: "/master/warehouses" },
      { label: "Lokasi", href: "/master/locations" },
      { label: "Akun Bank", href: "/master/banks" },
      { label: "Pajak", href: "/master/taxes" },
    ],
  },

  // Pembelian
  {
    label: "Pembelian",
    href: "/purchasing",
    icon: "🛒",
    children: [
      { label: "Permintaan Pembelian (PR)", href: "/purchasing/requests" },
      { label: "Pesanan Pembelian (PO)", href: "/purchasing/orders" },
      { label: "Penerimaan Barang (GRN)", href: "/purchasing/receipts" },
      { label: "Invoice Pembelian (AP)", href: "/purchasing/invoices" },
      { label: "Pembayaran", href: "/purchasing/payments" },
      { label: "Retur Pembelian", href: "/purchasing/returns" },
    ],
  },

  // Inventory
  {
    label: "Inventory",
    href: "/inventory",
    icon: "📦",
    children: [
      { label: "Kartu Stok", href: "/inventory/stock-cards" },
      { label: "Mutasi Barang", href: "/inventory/mutations" },
      { label: "Stock Opname", href: "/inventory/stock-opname" },
      { label: "Transfer Antar Gudang", href: "/inventory/transfers" },
      { label: "Quality Control (QC)", href: "/inventory/qc" },
    ],
  },

  // Penjualan
  {
    label: "Penjualan",
    href: "/sales",
    icon: "💰",
    children: [
      { label: "Penawaran (Quotation)", href: "/sales/quotations" },
      { label: "Pesanan Penjualan (SO)", href: "/sales/orders" },
      { label: "Pengiriman Barang (DO)", href: "/sales/deliveries" },
      { label: "Invoice Penjualan (AR)", href: "/sales/invoices" },
      { label: "Penerimaan Pembayaran", href: "/sales/receipts" },
      { label: "Retur Penjualan", href: "/sales/returns" },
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
