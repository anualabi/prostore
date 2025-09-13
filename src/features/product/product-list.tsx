import { prisma } from "@/lib/prisma";

import ProductCard from "./product-card";

export default async function ProductList() {
  const products = await prisma.product.findMany({
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="my-10">
      <h2 className="font-bold mb-4 text-2xl">Newest Arrivals</h2>
      <ul className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 grid-cols-1">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </ul>
    </div>
  );
}
