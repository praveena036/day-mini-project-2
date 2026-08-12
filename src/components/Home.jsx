function Home() {
  return (
    <section className="page home-page">

      <div className="hero-badge">
        ✨ Welcome to our store
      </div>

      <h1 className="hero-title">
        Welcome to <span>Product App</span>
      </h1>

      <p className="hero-text">
        Discover amazing products at the best prices.
      </p>

      <div className="hero-buttons">
        <a href="/products" className="main-button">
          Explore Products
        </a>

        <a href="/contact" className="second-button">
          Contact Us
        </a>
      </div>

      <div className="floating-products">
        <div className="float-item item1">💻</div>
        <div className="float-item item2">📱</div>
        <div className="float-item item3">🎧</div>
        <div className="float-item item4">⌚</div>
      </div>

    </section>
  );
}

export default Home;