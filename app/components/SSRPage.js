import ProductGrid from './ProductGrid';

export default async function SSRPage({ productCount }) {
  const res = await fetch(
        `https://dummyjson.com/products?limit=${productCount}&select=id,title,description,price,thumbnail,rating,discountPercentage,category`,
  );
  const data = await res.json();
  return (
      <ProductGrid products={data.products} />
  );
}