"use client";

import { usePathname } from "next/navigation";
import type { NavItem } from "./Sidebar";

function findActiveItem(pathname: string, items: NavItem[]): NavItem | null {
    for (const item of items) {
        if (pathname === item.href || pathname.startsWith(item.href + "/")) {
            if (item.children && item.children.length) {
                // Cari child lebih detail
                const childActive = findActiveItem(pathname, item.children);
                return childActive ?? item;
            }
            return item;
        }
    }
    return null;
}

export function Topbar({ onMenu, items }: { onMenu: () => void; items: NavItem[] }) {
    const pathname = usePathname();
    const activeItem = findActiveItem(pathname ?? "/", items);

    return (
        <header className="sticky top-0 z-30 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="flex h-14 items-center justify-between px-3 md:px-5">
                {/* Left: Hamburger + Title */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onMenu}
                        className="inline-flex md:hidden items-center justify-center rounded-md border px-2.5 py-2 text-sm hover:bg-gray-50"
                        aria-label="Open menu"
                    >
                        ☰
                    </button>
                    <h1 className="text-base font-semibold text-gray-700 truncate">
                        {activeItem?.label ?? "Dashboard"}
                    </h1>
                </div>

                {/* Right: Search & Profile */}
                <div className="flex items-center gap-2">
                    <input
                        className="hidden sm:block rounded-md border px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                        placeholder="Search…"
                    />
                    <div className="size-8 rounded-full bg-gray-200" />
                </div>
            </div>
        </header>
    );
}
