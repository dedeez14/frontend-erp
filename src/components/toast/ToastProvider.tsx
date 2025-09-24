"use client";
import * as React from "react";

export type Toast = { id: string; title: string; description?: string };

const Ctx = React.createContext<{
    toasts: Toast[];
    push: (t: Omit<Toast, "id">) => void;
    dismiss: (id: string) => void;
} | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<Toast[]>([]);

    const push = (t: Omit<Toast, "id">) => setToasts((s) => [{ id: crypto.randomUUID(), ...t }, ...s]);
    const dismiss = (id: string) => setToasts((s) => s.filter((x) => x.id !== id));

    return (
        <Ctx.Provider value={{ toasts, push, dismiss }}>
            {children}
            <div className="pointer-events-none fixed inset-x-0 top-2 z-[70] mx-auto flex w-full max-w-sm flex-col gap-2 p-2">
                {toasts.map((t) => (
                    <div key={t.id} className="pointer-events-auto rounded-xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{t.title}</p>
                                {t.description && <p className="text-xs text-gray-500 dark:text-gray-400">{t.description}</p>}
                            </div>
                            <button onClick={() => dismiss(t.id)} className="rounded-lg px-2 py-1 text-xs text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">Tutup</button>
                        </div>
                    </div>
                ))}
            </div>
        </Ctx.Provider>
    );
}

export function useToast() {
    const ctx = React.useContext(Ctx);
    if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
    return ctx;
}