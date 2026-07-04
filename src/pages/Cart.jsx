import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


function Cart() {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products to see them here.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="cart-item-info">
                  <h2>{item.title}</h2>
                  <p>${item.price}</p>
                  <p>Quantity: {item.quantity || 1}</p>
                </div>

                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Items: {cartItems.length}</p>
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
            <Link to="/checkout" className="checkout-link">Checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;