import { getProductById } from "@/lib/dummyjson";
import Link from "next/link";

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
    const p = await getProductById(params.id);

    return (
        <div className="space-y-4">
            <Link href="/master/products" className="text-sm text-emerald-700 hover:underline">← Kembali</Link>
            <div className="rounded-xl border bg-white p-4">
                <div className="flex items-start gap-4">
                    <div className="w-40 h-40 overflow-hidden rounded-md border bg-gray-50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {p.thumbnail ? <img src={p.thumbnail} alt={p.title} className="h-full w-full object-cover" /> : null}
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-lg font-semibold">{p.title}</h1>
                        <div className="text-sm text-gray-500">{p.category}</div>
                        <div className="text-base font-bold">Rp {p.price.toLocaleString("id-ID")}</div>
                        <div className="text-sm">Stok: {p.stock}</div>
                    </div>
                </div>
                {p.description ? <p className="mt-4 text-sm text-gray-700">{p.description}</p> : null}
            </div>
        </div>
    );
}
