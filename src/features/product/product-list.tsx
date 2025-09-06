import { sampleData } from "@/app/__data__/products";

export default function ProductList() {
  return (
    <div className="my-10">
      <h2 className="font-bold mb-4 text-2xl">Newest Arrivals</h2>
      <ul className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 grid-cols-1">
        {sampleData.products.slice(0, 4).map((product) => (
          <li key={product.slug} className="border p-4">
            {product.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
