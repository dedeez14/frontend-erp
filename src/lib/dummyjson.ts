// src/lib/dummyjson.ts
import { z } from "zod";

export const ProductDetailSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().optional().nullable(),
  category: z.string(),
  price: z.number(),
  stock: z.number(),
  thumbnail: z.string().optional().nullable(),
});

const ProductsResponseSchema = z.object({
  products: z.array(ProductDetailSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type ProductDetail = z.infer<typeof ProductDetailSchema>;

export async function getProducts(params: {
  page?: number; // 1-based
  limit?: number; // default 10 (max 100 by API)
  q?: string; // optional search
  sortBy?: string; // optional (docs support sortBy/order)
  order?: "asc" | "desc";
}) {
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(params.limit ?? 10)));
  const skip = (page - 1) * limit;

  const usp = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  if (params.q) usp.set("q", params.q);
  if (params.sortBy) usp.set("sortBy", params.sortBy);
  if (params.order) usp.set("order", params.order);

  const endpoint = params.q
    ? `https://dummyjson.com/products/search?${usp.toString()}`
    : `https://dummyjson.com/products?${usp.toString()}`;

  const res = await fetch(endpoint, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`DummyJSON: ${res.status} ${res.statusText}`);
  const json = await res.json();
  const parsed = ProductsResponseSchema.safeParse(json);
  if (!parsed.success) throw new Error("Invalid products payload");
  return parsed.data;
}

export async function getProductById(id: string | number) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Product not found");
  const json = await res.json();
  return ProductDetailSchema.parse(json);
}

// ⚠️ Docs: add/update/delete disimulasikan (tidak persist). Kita tetap panggil utk demo UI. :contentReference[oaicite:2]{index=2}
export async function addProduct(input: Partial<ProductDetail>) {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to add");
  return ProductDetailSchema.partial().parse(await res.json());
}

export async function updateProduct(id: number, input: Partial<ProductDetail>) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "PUT", // atau PATCH
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to update");
  return ProductDetailSchema.partial().parse(await res.json());
}
