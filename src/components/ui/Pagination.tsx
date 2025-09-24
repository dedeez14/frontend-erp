import { Button } from "@/components/ui/Button";

export type PageInfo = { page: number; pageSize: number; total: number };

export function Pagination({ info, onChange }: { info: PageInfo; onChange: (next: PageInfo) => void }) {
    const totalPages = Math.max(1, Math.ceil(info.total / info.pageSize));
    const prev = () => onChange({ ...info, page: Math.max(1, info.page - 1) });
    const next = () => onChange({ ...info, page: Math.min(totalPages, info.page + 1) });

    return (
        <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-500">Hal {info.page} dari {totalPages} • {info.total} data</p>
            <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={prev} disabled={info.page === 1}>Sebelumnya</Button>
                <Button size="sm" onClick={next} disabled={info.page >= totalPages}>Berikutnya</Button>
            </div>
        </div>
    );
}