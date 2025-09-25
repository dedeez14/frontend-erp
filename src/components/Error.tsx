"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="rounded-xl border bg-white p-6">
            <h2 className="text-lg font-semibold text-red-600">Gagal memuat produk</h2>
            <p className="mt-2 text-sm text-gray-600">{error.message}</p>
            <button
                onClick={() => reset()}
                className="mt-4 rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
            >
                Coba lagi
            </button>
        </div>
    );
}
