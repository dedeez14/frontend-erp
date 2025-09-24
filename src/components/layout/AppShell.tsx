"use client";

import { useState } from "react";
import type { NavItem } from "./Sidebar";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export default function AppShell({
    items,
    children,
}: {
    items: NavItem[];
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-dvh bg-gray-50 text-gray-900">
            <div className="md:grid md:grid-cols-[18rem_1fr]">
                <Sidebar items={items} open={open} onClose={() => setOpen(false)} />

                {/* Main */}
                <div className="md:col-start-2">
                    <Topbar onMenu={() => setOpen(true)} items={items} />
                    <main className="p-3 md:p-6">{children}</main>
                </div>
            </div>
        </div>
    );
}
