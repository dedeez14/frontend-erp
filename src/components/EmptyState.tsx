import { Button } from "@/components/ui/Button";

export function EmptyState({
    title = "Belum ada data",
    description = "Coba tambah data baru atau ubah filter.",
    action,
}: {
    title?: string;
    description?: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center dark:border-gray-700">
            <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-emerald-100" />
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>
            <div className="mt-4">{action ?? <Button>Tambah Data</Button>}</div>
        </div>
    );
}