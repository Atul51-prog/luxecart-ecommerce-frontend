import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
function Navbar(){
  const { cartItems } =useCart();
  const { wishlistItems } = useWishlist();
  return (
    <nav>
      <h2>LuxeCart</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/wishlist">Wishlist ({wishlistItems.length})</Link>
        <Link to="/cart">Cart ({cartItems.length})</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}
 export default Navbar;