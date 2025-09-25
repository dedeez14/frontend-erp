"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { addProduct, updateProduct, deleteProduct, type ProductDetail } from "@/lib/dummy/products";

function Toast({ message, type }: { message: string; type: "success" | "error" }) {
    return (
        <div className={`fixed bottom-4 right-4 rounded-md px-3 py-2 text-sm shadow-lg
      ${type === "success" ? "bg-emerald-600 text-white" : "bg-red-600 text-white"}`}>
            {message}
        </div>
    );
}

export default function ProductsClient({
    rows,
    total,
    page,
    limit,
    q,
    makeColumns,
}: {
    rows: ProductDetail[];
    total: number;
    page: number;
    limit: number;
    q: string;
    makeColumns: (opts: {
        onEdit: (p: ProductDetail) => void;
        onDelete: (p: ProductDetail) => void;
    }) => ColumnDef<ProductDetail, any>[];
}) {
    const router = useRouter();
    const sp = useSearchParams();

    const [items, setItems] = useState<ProductDetail[]>(rows);
    const [showAdd, setShowAdd] = useState(false);
    const [editItem, setEditItem] = useState<ProductDetail | null>(null);
    const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<ProductDetail | null>(null);

    const setParam = (key: string, value?: string) => {
        const usp = new URLSearchParams(sp.toString());
        if (value && value.length) usp.set(key, value);
        else usp.delete(key);
        router.push(`?${usp.toString()}`);
    };

    const onPageChange = (nextPage: number) => setParam("page", String(nextPage));
    const onLimitChange = (nextLimit: number) => setParam("limit", String(nextLimit));
    const onSearch = (query: string) => {
        setParam("q", query);
        setParam("page", "1");
    };

    const columns = useMemo(
        () =>
            makeColumns({
                onEdit: (p) => setEditItem(p),
                onDelete: (p) => setConfirmDelete(p),
            }),
        [makeColumns]
    );

    // Add
    async function handleAdd(payload: Partial<ProductDetail>) {
        // Optimistic prepend
        const temp: ProductDetail = {
            id: Math.max(0, ...items.map((i) => i.id)) + 1,
            title: payload.title || "New Product",
            description: payload.description ?? "",
            category: payload.category || "misc",
            price: payload.price ?? 0,
            stock: payload.stock ?? 0,
            thumbnail: payload.thumbnail ?? null,
        };
        setItems((prev) => [temp, ...prev]);

        try {
            await addProduct(payload);
            setToast({ msg: "Produk berhasil ditambahkan (simulasi)", type: "success" });
        } catch (e) {
            setItems(rows);
            setToast({ msg: "Gagal menambah produk", type: "error" });
        } finally {
            setShowAdd(false);
            setTimeout(() => setToast(null), 2000);
        }
    }

    // Edit
    async function handleEdit(id: number, payload: Partial<ProductDetail>) {
        const before = items;
        setItems((prev) => prev.map((p) => (p.id === id ? { ...p, ...payload } : p)));
        try {
            await updateProduct(id, payload);
            setToast({ msg: "Produk diperbarui (simulasi)", type: "success" });
        } catch (e) {
            setItems(before);
            setToast({ msg: "Gagal update produk", type: "error" });
        } finally {
            setEditItem(null);
            setTimeout(() => setToast(null), 2000);
        }
    }

    // Delete
    async function handleDeleteConfirm() {
        if (!confirmDelete) return;
        const id = confirmDelete.id;
        const before = items;
        setItems((prev) => prev.filter((p) => p.id !== id));
        try {
            await deleteProduct(id);
            setToast({ msg: "Produk dihapus (simulasi)", type: "success" });
        } catch (e) {
            setItems(before);
            setToast({ msg: "Gagal menghapus produk", type: "error" });
        } finally {
            setConfirmDelete(null);
            setTimeout(() => setToast(null), 2000);
        }
    }

    return (
        <div className="space-y-3">
            {/* Toolbar */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                    <input
                        defaultValue={q}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onSearch((e.target as HTMLInputElement).value);
                        }}
                        placeholder="Cari nama produk… (Enter)"
                        className="h-9 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                    />
                    {q && (
                        <button
                            onClick={() => onSearch("")}
                            className="h-9 rounded-md border px-2 text-sm hover:bg-gray-50"
                        >
                            Clear
                        </button>
                    )}
                </div>
                <button
                    onClick={() => setShowAdd(true)}
                    className="h-9 rounded-md border bg-emerald-600 px-3 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    + Tambah Produk
                </button>
            </div>

            {/* Tabel */}
            <DataTable columns={columns} data={items} title="Daftar Produk" searchColumn="title" />

            {/* Pagination footer */}
            <div className="flex flex-col gap-2 border-t p-3 sm:flex-row sm:items-center sm:justify-between rounded-b-xl bg-white">
                <div className="text-xs text-gray-500">{total ? `Total ${total} produk` : null}</div>
                <div className="flex items-center gap-2">
                    <select
                        value={limit}
                        onChange={(e) => onLimitChange(Number(e.target.value))}
                        className="h-9 rounded-md border bg-white px-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                    >
                        {[5, 10, 20, 30, 50, 100].map((n) => <option key={n} value={n}>{n}/page</option>)}
                    </select>
                    <button
                        onClick={() => onPageChange(Math.max(1, page - 1))}
                        disabled={page <= 1}
                        className="h-9 rounded-md border px-2 text-sm disabled:opacity-50"
                    >
                        ‹ Prev
                    </button>
                    <span className="text-sm">Page {page}</span>
                    <button
                        onClick={() => onPageChange(page + 1)}
                        disabled={page * limit >= total}
                        className="h-9 rounded-md border px-2 text-sm disabled:opacity-50"
                    >
                        Next ›
                    </button>
                </div>
            </div>

            {/* Modal Add */}
            {showAdd && (
                <ProductForm
                    title="Tambah Produk"
                    onCancel={() => setShowAdd(false)}
                    onSubmit={(v) => handleAdd(v)}
                />
            )}

            {/* Modal Edit */}
            {editItem && (
                <ProductForm
                    title={`Edit: ${editItem.title}`}
                    initial={editItem}
                    onCancel={() => setEditItem(null)}
                    onSubmit={(v) => handleEdit(editItem.id, v)}
                />
            )}

            {/* Confirm Delete */}
            {confirmDelete && (
                <ConfirmDialog
                    title="Hapus Produk?"
                    desc={`Anda akan menghapus "${confirmDelete.title}". Tindakan ini disimulasikan oleh API.`}
                    onCancel={() => setConfirmDelete(null)}
                    onConfirm={handleDeleteConfirm}
                />
            )}

            {toast && <Toast message={toast.msg} type={toast.type} />}
        </div>
    );
}

/* ---------- Reusable UI ---------- */
function ProductForm({
    title,
    initial,
    onCancel,
    onSubmit,
}: {
    title: string;
    initial?: Partial<ProductDetail>;
    onCancel: () => void;
    onSubmit: (v: Partial<ProductDetail>) => void;
}) {
    const [form, setForm] = useState<Partial<ProductDetail>>({
        title: initial?.title ?? "",
        category: initial?.category ?? "",
        price: initial?.price ?? 0,
        stock: initial?.stock ?? 0,
        description: initial?.description ?? "",
        thumbnail: initial?.thumbnail ?? "",
    });

    const canSubmit =
        (form.title?.trim()?.length ?? 0) > 0 &&
        (form.category?.trim()?.length ?? 0) > 0 &&
        Number(form.price) >= 0 &&
        Number.isFinite(Number(form.price)) &&
        Number(form.stock) >= 0 &&
        Number.isInteger(Number(form.stock));

    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border bg-white p-4 shadow-lg">
                <h3 className="mb-3 text-sm font-semibold">{title}</h3>
                <div className="space-y-2">
                    <div className="grid grid-cols-1 gap-2">
                        <label className="text-xs text-gray-600">Nama</label>
                        <input
                            className="w-full rounded-md border px-3 py-2 text-sm"
                            placeholder="Nama produk"
                            value={form.title ?? ""}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                        <label className="text-xs text-gray-600">Kategori</label>
                        <input
                            className="w-full rounded-md border px-3 py-2 text-sm"
                            placeholder="Kategori"
                            value={form.category ?? ""}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="text-xs text-gray-600">Harga</label>
                            <input
                                className="w-full rounded-md border px-3 py-2 text-sm"
                                placeholder="Harga"
                                type="number"
                                value={form.price ?? 0}
                                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                                min={0}
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-600">Stok</label>
                            <input
                                className="w-full rounded-md border px-3 py-2 text-sm"
                                placeholder="Stok"
                                type="number"
                                value={form.stock ?? 0}
                                onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                                min={0}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                        <label className="text-xs text-gray-600">Thumbnail URL (opsional)</label>
                        <input
                            className="w-full rounded-md border px-3 py-2 text-sm"
                            placeholder="https://..."
                            value={form.thumbnail ?? ""}
                            onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                        <label className="text-xs text-gray-600">Deskripsi (opsional)</label>
                        <textarea
                            className="w-full rounded-md border px-3 py-2 text-sm"
                            rows={3}
                            placeholder="Keterangan produk…"
                            value={form.description ?? ""}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                    </div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                    <button className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={onCancel}>
                        Batal
                    </button>
                    <button
                        disabled={!canSubmit}
                        className="rounded-md border bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700 disabled:opacity-50"
                        onClick={() => canSubmit && onSubmit(form)}
                    >
                        Simpan
                    </button>
                </div>
            </div>
        </div>
    );
}

function ConfirmDialog({
    title,
    desc,
    onCancel,
    onConfirm,
}: {
    title: string;
    desc: string;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border bg-white p-4 shadow-lg">
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-gray-600">{desc}</p>
                <div className="mt-4 flex justify-end gap-2">
                    <button className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={onCancel}>
                        Batal
                    </button>
                    <button
                        className="rounded-md border border-red-200 bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                        onClick={onConfirm}
                    >
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    );
}
