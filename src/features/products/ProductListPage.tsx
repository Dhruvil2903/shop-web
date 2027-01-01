import { useEffect, useState } from 'react'


interface Product { id: number, name: string, price: number }

function ProductListPage() {

  const [products, setProducts] = useState<Product[]>([]);


  useEffect(() => {
    fetch("/api/v1/products")
      .then((answer) => answer.json())
      .then((data) => setProducts(data.content));
  }, []);

  return (
    <section className="p-10">
      <h1 className="text-title font-bold text-blaze">All shoes</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}: ${product.price}</li>
        ))}
      </ul>

    </section>
  )
}

export default ProductListPage
