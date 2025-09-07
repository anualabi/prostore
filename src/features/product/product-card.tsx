import Image from "next/image";
import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

type ProductCardProps = Readonly<{
  product: {
    name: string;
    slug: string;
    images: string[];
    price: number;
    brand: string;
    rating: number;
    stock: number;
  };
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
          <p>{rating} stars</p>
          {stock > 0 ? (
            <p>${price.toFixed(2)}</p>
          ) : (
            <p className="text-red-500">Out of stock</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
