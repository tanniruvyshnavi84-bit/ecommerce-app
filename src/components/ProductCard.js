function ProductCard({ product, setCart }) {

  const addToCart = () => {
    setCart(prev => [...prev, product]);   // ✅ FIXED
    alert("Added to cart");
  };

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;