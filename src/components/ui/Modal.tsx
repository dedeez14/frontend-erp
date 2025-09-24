import * as React from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";

export function Modal({
    open,
    onClose,
    title,
    children,
    footer,
}: {
    open: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
}) {
    const [mounted, setMounted] = React.useState(false);
    React.useEffect(() => setMounted(true), []);
    if (!mounted) return null;
    if (!open) return null;

    return createPortal(
        <div aria-modal className="fixed inset-0 z-[60] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative z-10 w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl dark:bg-gray-900 dark:border-gray-700">
                {title && <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>}
                <div className="text-sm text-gray-700 dark:text-gray-200">{children}</div>
                <div className="mt-4 flex items-center justify-end gap-2">
                    {footer ?? (
                        <>
                            <Button variant="ghost" onClick={onClose}>Batal</Button>
                            <Button type="submit">Simpan</Button>
                        </>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}