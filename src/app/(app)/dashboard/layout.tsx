import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const items = [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Penjualan", href: "/sales" },
        { label: "Pembelian", href: "/purchases" },
        { label: "Persediaan", href: "/inventory" },
        { label: "Akuntansi", href: "/accounting" },
    ];

    return (
        <div className="min-h-dvh bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            {/* <Topbar />
            <div className="mx-auto flex w-full max-w-7xl">
                <Sidebar />
                <main className="flex-1 p-4">{children}</main>
            </div> */}
        </div>
    );
}