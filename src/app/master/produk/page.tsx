import { getProducts } from "@/lib/dummy/products";
import ProductsClient from "./ProductClient";
import { makeColumns } from "./products.columns";

export const metadata = { title: "Master Produk" };

export default async function ProductsPage({
    searchParams,
}: {
    searchParams?: { page?: string; limit?: string; q?: string; sortBy?: string; order?: "asc" | "desc" };
}) {
    const page = Number(searchParams?.page ?? 1);
    const limit = Number(searchParams?.limit ?? 10);
    const q = searchParams?.q ?? "";
    const sortBy = searchParams?.sortBy;
    const order = searchParams?.order;

    const { products, total, skip, limit: usedLimit } = await getProducts({ page, limit, q, sortBy, order });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl font-semibold">Master Produk</h1>
            </div>

            <ProductsClient
                rows={products}
                total={total}
                page={Math.floor(skip / usedLimit) + 1}
                limit={usedLimit}
                q={q}
                makeColumns={makeColumns}
            />
        </div>
    );
}
