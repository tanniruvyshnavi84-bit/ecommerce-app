import ProductCard from "../components/ProductCard";

function Home({ setCart }) {   // ✅ must receive

  const products = [
    { id: 1, name: "Shoes", price: 1200 },
    { id: 2, name: "Watch", price: 2500 },
    { id: 3, name: "Bag", price: 1500 },
  ];

  return (
    <div className="container">
      <h1>Products</h1>
      <div className="grid">
        {products.map((p) => (
          <ProductCard 
            key={p.id} 
            product={p} 
            setCart={setCart}   // ✅ must pass
          />
        ))}
      </div>
    </div>
  );
}

export default Home;