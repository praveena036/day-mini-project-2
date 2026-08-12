function Cart() {
  return (
    <section className="page cart-page">

      <div className="cart-icon">
        🛒
      </div>

      <h1 className="section-title">
        Your <span>Cart</span>
      </h1>

      <div className="cart-box">

        <div className="empty-cart-icon">
          🛍️
        </div>

        <h2>Your Cart is Empty</h2>

        <p>
          You haven't added any products yet.
        </p>

        <a href="/products" className="main-button">
          Start Shopping
        </a>

      </div>

    </section>
  );
}

export default Cart;