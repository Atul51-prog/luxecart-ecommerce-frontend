import { useState } from "react";
function Checkout() {
  const [orderPlaced, setOrderPlaced] = useState(false);
  if (orderPlaced) {
  return (
    <div className="order-success">
      <h1>Order Placed Successfully!</h1>
      <p>Thank you for shopping with LuxeCart.</p>
    </div>
  );
}
  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form className="checkout-form">
          <h2>Shipping Details</h2>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Phone Number" />
          <input type="text" placeholder="Address" />
          <input type="text" placeholder="City" />

          <h2>Payment Method</h2>

          <label>
            <input type="radio" name="payment" defaultChecked />
            Card Payment
          </label>

          <label>
            <input type="radio" name="payment" />
            Cash on Delivery
          </label>

          <button type="button"onClick={()=> setOrderPlaced(true)}>Place Order</button>
        </form>

        <div className="checkout-info">
          <h2>Secure Checkout</h2>
          <p>Your order details are safe and protected.</p>
          <p>Fast delivery available on selected products.</p>
          <p>Easy returns within 7 days.</p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;