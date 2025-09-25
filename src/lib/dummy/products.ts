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
  page?: number;
  limit?: number;
  q?: string;
  sortBy?: string;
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

// ADD (simulasi – tidak persist di server)
export async function addProduct(input: Partial<ProductDetail>) {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to add");
  return (await res.json()) as Partial<ProductDetail>;
}

// UPDATE (simulasi – tidak persist di server)
export async function updateProduct(id: number, input: Partial<ProductDetail>) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "PUT", // bisa PATCH
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to update");
  return (await res.json()) as Partial<ProductDetail>;
}

// DELETE (simulasi – API akan “menghapus” secara response saja)
export async function deleteProduct(id: number) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete");
  return (await res.json()) as {
    id: number;
    isDeleted?: boolean;
    deletedOn?: string;
  };
}
