// import type { DummyProduct } from "@/lib/dummyjson";

// export type Product = {
//   id: number;
//   code: string;
//   name: string;
//   category: string;
//   price: number;
//   stock: number;
//   status: "Aktif" | "Nonaktif";
//   thumbnail?: string | null;
// };

// export function mapDummyToProduct(d: DummyProduct): Product {
//   return {
//     id: d.id,
//     code: `PRD-${String(d.id).padStart(3, "0")}`,
//     name: d.title,
//     category: d.category,
//     price: d.price,
//     stock: d.stock,
//     status: d.stock > 0 ? "Aktif" : "Nonaktif",
//     thumbnail: d.thumbnail ?? null,
//   };
// }
