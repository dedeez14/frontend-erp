export const toIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const toNum = (n: number) => new Intl.NumberFormat("id-ID").format(n);
