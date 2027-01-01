import { useEffect, useState } from 'react'
import './App.css'

interface Product { id: number, name: string, price: number }

function App() {

  const [products, setProducts] = useState<Product[]>([]);


  useEffect(() => {
    fetch("/api/v1/products")
      .then((answer) => answer.json())
      .then((data) => setProducts(data.content));
  }, []);

  return (
    <main className="p-10">
      <h1 className="text-title font-bold text-blaze">My shoe shop</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}: ${product.price}</li>
        ))}
      </ul>

    </main>
  )
}

export default App
