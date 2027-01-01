import { useSearchParams } from "react-router";
import { useProducts } from "./api";

export function ProductListPage() {
  const [params] = useSearchParams();
  const { data, isPending, isError } = useProducts(params);

  if (isPending) return <p className="p-10">Loading...</p>;
  if (isError)
    return (
      <p className="p-10">We could not load the shoes. Please try again.</p>
    );

  return (
    <section className="p-10">
      <h1 className="text-title font-bold text-blaze">All shoes</h1>
      <p className="text-muted">{data.page.totalElements} products</p>
      <ul className="mt-6 space-y-2">
        {data.content.map((product) => (
          <li key={product.id}>
            {product.name}: ${product.price}
          </li>
        ))}
      </ul>
    </section>
  );
}
