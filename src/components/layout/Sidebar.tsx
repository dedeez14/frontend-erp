"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export type NavItem = {
    label: string;
    href: string;
    icon?: React.ReactNode;
    children?: NavItem[];
};

export function Sidebar({
    items,
    open,
    onClose,
}: {
    items: NavItem[];
    open: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();

    // Helpers
    const isExactActive = (href: string) =>
        pathname === href || pathname === href.replace(/\/+$/, "");
    const isTreeActive = (node: NavItem): boolean => {
        if (isExactActive(node.href) || pathname?.startsWith(node.href + "/")) return true;
        return (node.children ?? []).some(isTreeActive);
    };

    // Expanded state per "section" keyed by href (stable & unique)
    const initiallyExpanded = useMemo(() => {
        const map: Record<string, boolean> = {};
        const walk = (nodes: NavItem[]) => {
            for (const n of nodes) {
                if (n.children?.length) {
                    map[n.href] = isTreeActive(n);
                    walk(n.children);
                }
            }
        };
        walk(items);
        return map;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, items]);

    const [expanded, setExpanded] = useState<Record<string, boolean>>(initiallyExpanded);

    // Sink initial expand when route changes (keep user toggles minimal surprise)
    useEffect(() => {
        setExpanded((prev) => ({ ...initiallyExpanded, ...prev }));
    }, [initiallyExpanded]);

    // Tutup drawer saat pindah route (mobile UX)
    useEffect(() => {
        onClose?.();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const toggle = (key: string) =>
        setExpanded((s) => ({ ...s, [key]: !s[key] }));

    // Icon caret kecil
    const Caret = ({ open }: { open: boolean }) => (
        <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            className={`h-4 w-4 transition-transform ${open ? "rotate-90" : ""}`}
        >
            <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 0 1-1.06-1.06l4-4-4-4a.75.75 0 0 1 1.06-1.06l4.53 4.53a.75.75 0 0 1 0 1.06l-4.53 4.53z"
                clipRule="evenodd"
            />
        </svg>
    );

    const LeafLink = ({ item }: { item: NavItem }) => {
        const active =
            isExactActive(item.href) || pathname?.startsWith(item.href + "/");
        return (
            <Link
                href={item.href}
                className={[
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                        ? "bg-emerald-100 text-emerald-700"
                        : "text-gray-600 hover:bg-gray-100",
                ].join(" ")}
            >
                {item.icon && <span className="text-base">{item.icon}</span>}
                <span className="truncate">{item.label}</span>
            </Link>
        );
    };

    const Branch = ({ item, level = 0 }: { item: NavItem; level?: number }) => {
        const hasChildren = (item.children?.length ?? 0) > 0;
        const key = item.href;
        const open = !!expanded[key];
        const active = isTreeActive(item);

        if (!hasChildren) {
            return <LeafLink item={item} />;
        }

        return (
            <div>
                <button
                    type="button"
                    onClick={() => toggle(key)}
                    aria-expanded={open}
                    aria-controls={`sect-${btoa(key).replace(/=+$/, '')}`}
                    className={[
                        "flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active ? "bg-emerald-50 text-emerald-700" : "text-gray-700 hover:bg-gray-100",
                    ].join(" ")}
                >
                    <span className="flex min-w-0 items-center gap-2">
                        {item.icon && <span className="text-base">{item.icon}</span>}
                        <span className="truncate">{item.label}</span>
                    </span>
                    <Caret open={open} />
                </button>

                {/* Children list with height transition */}
                <div
                    id={`sect-${btoa(key).replace(/=+$/, '')}`}
                    className={`overflow-hidden transition-[grid-template-rows] duration-200 ease-out grid ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                >
                    <ul className="min-h-0 space-y-1 pl-3">
                        {item.children!.map((child) => (
                            <li key={child.href} className="min-w-0">
                                {"children" in child && child.children?.length ? (
                                    <Branch item={child} level={level + 1} />
                                ) : (
                                    <LeafLink item={child} />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        );
    };

    return (
        <>
            {/* Overlay mobile */}
            <div
                aria-hidden={!open}
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            />

            {/* Drawer mobile + sidebar desktop */}
            <aside
                className={[
                    "fixed inset-y-0 left-0 z-50 w-72 border-r bg-white shadow-sm transition-transform md:static md:z-0 md:translate-x-0",
                    open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
                    "flex h-full flex-col",
                ].join(" ")}
                role="navigation"
                aria-label="Sidebar"
            >
                {/* Brand */}
                <div className="flex items-center gap-2 border-b px-4 py-4 h-14">
                    <div className="size-8 rounded-lg bg-emerald-500" />
                    <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">Project ERP</div>
                        <div className="truncate text-xs text-gray-500">Internal System</div>
                    </div>
                </div>

                {/* Menu */}
                <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
                    {items.map((item) => (
                        <div key={item.href}>
                            {"children" in item && item.children?.length ? (
                                <Branch item={item} />
                            ) : (
                                <LeafLink item={item} />
                            )}
                        </div>
                    ))}
                </nav>

                {/* Footer mini */}
                <div className="border-t p-3 text-xs text-gray-500">v1.0.0</div>
            </aside>
        </>
    );
}
