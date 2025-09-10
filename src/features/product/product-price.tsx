type ProductPriceProps = Readonly<{
  price: number;
  stock: number;
}>;

export default function ProductPrice({ price, stock }: ProductPriceProps) {
  if (stock <= 0) return <p className="text-red-500">Out of stock</p>;

  const dollars = Math.floor(price);
  const cents = Math.round((price - dollars) * 100)
    .toString()
    .padStart(2, "0");

  return (
    <div>
      <span className="text-xs align-top">$</span>
      <span className="font-bold text-xl">{dollars}</span>
      <span className="text-xs align-top">{cents}</span>
    </div>
  );
}
