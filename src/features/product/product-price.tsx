import { Product } from "@prisma/client";

import { cn } from "@/lib/utils";

type ProductPriceProps = Pick<Product, "price" | "stock"> & {
  className?: string;
};

export default function ProductPrice({
  price,
  stock,
  className,
}: Readonly<ProductPriceProps>) {
  if (stock <= 0) return <p className="text-red-500">Out of stock</p>;

  const priceNum = typeof price === "number" ? price : Number(price);

  const dollars = Math.floor(priceNum);
  const cents = Math.round((priceNum - dollars) * 100)
    .toString()
    .padStart(2, "0");

  return (
    <div className={cn("text-2xl", className)}>
      <span className="text-xs align-top">$</span>
      <span className="font-bold">{dollars}</span>
      <span className="text-xs align-top">{cents}</span>
    </div>
  );
}
