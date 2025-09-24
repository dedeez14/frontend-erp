import * as React from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

export function useConfirm() {
    const [state, setState] = React.useState<{ open: boolean; title?: string; message?: string; resolve?: (v: boolean) => void }>({ open: false });

    const confirm = React.useCallback((opts: { title?: string; message?: string }) => {
        return new Promise<boolean>((resolve) => setState({ open: true, resolve, ...opts }));
    }, []);

    const ConfirmEl = (
        <Modal
            open={state.open}
            onClose={() => state.resolve?.(false)}
            title={state.title ?? "Konfirmasi"}
        >
            <p className="text-sm text-gray-700 dark:text-gray-200">{state.message ?? "Lanjutkan aksi ini?"}</p>
            <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => state.resolve?.(false)}>Batal</Button>
                <Button onClick={() => state.resolve?.(true)}>Ya, Lanjut</Button>
            </div>
        </Modal>
    );

    return { confirm, ConfirmEl } as const;
}