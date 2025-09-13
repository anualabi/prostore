import { Product } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

import ProductPrice from "./product-price";

type ProductCardProps = Readonly<{
  product: Product;
}>;

export default function ProductCard({ product }: ProductCardProps) {
  const { name, slug, images, price, brand, rating, stock } = product;

  return (
    <Card>
      <CardHeader>
        <Link href={`/products/${slug}`}>
          <Image src={images[0]} alt={name} width={300} height={300} />
        </Link>
      </CardHeader>
      <CardContent className="grid gap-4">
        <p className="text-xs">{brand}</p>
        <Link href={`/products/${slug}`}>
          <span className="text-sm">{name}</span>
        </Link>
        <div className="flex justify-between items-center">
          <p>{parseFloat(`${rating}`)} stars</p>
          <ProductPrice price={parseFloat(`${price}`)} stock={stock} />
        </div>
      </CardContent>
    </Card>
  );
}
