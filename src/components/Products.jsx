function Products() {
  const products = [
    {
      id: 1,
      emoji: "💻",
      name: "Laptop",
      price: "₹50,000",
    },
    {
      id: 2,
      emoji: "📱",
      name: "Smart Phone",
      price: "₹25,000",
    },
    {
      id: 3,
      emoji: "🎧",
      name: "Headphones",
      price: "₹2,000",
    },
    {
      id: 4,
      emoji: "⌚",
      name: "Smart Watch",
      price: "₹5,000",
    },
  ];

  return (
    <section className="page">

      <div className="section-badge">
        🛍️ Our Collection
      </div>

      <h1 className="section-title">
        Explore Our <span>Products</span>
      </h1>

      <p className="section-text">
        Choose your favorite products from our collection.
      </p>

      <div className="product-container">

        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <div className="product-glow"></div>

            <div className="product-image">
              {product.emoji}
            </div>

            <h2>{product.name}</h2>

            <p className="price">
              {product.price}
            </p>

            <button>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Products;