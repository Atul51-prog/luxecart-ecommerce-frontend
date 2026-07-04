import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p>Premium Online Shopping</p>
          <h1>Discover Products That Match Your Style</h1>
          <p>
            Shop trending products, explore top categories, and build your cart
            with a smooth shopping experience.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features-section">
        <div>
          <h3>Fast Delivery</h3>
          <p>Quick and reliable delivery experience.</p>
        </div>

        <div>
          <h3>Secure Checkout</h3>
          <p>Simple and safe frontend checkout flow.</p>
        </div>

        <div>
          <h3>Smart Cart</h3>
          <p>Persistent cart with localStorage support.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;