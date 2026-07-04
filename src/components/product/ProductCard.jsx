import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
function ProductCard({ product }) {
  const { addToCart } = useCart();
const { addToWishlist } = useWishlist();
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
  <img src={product.thumbnail} alt={product.title} />
</Link>

      <div className="product-card-content">
        <p className="product-category">{product.category}</p>
        <Link to={`/products/${product.id}`}>
  <h3>{product.title}</h3>
</Link>
        <p className="product-price">${product.price}</p>
        <p className="product-rating">⭐ {product.rating}</p>

        <button onClick={()=> addToCart(product)}>Add to Cart</button>
        <button onClick={()=> addToWishlist(product)}>Add to wishlist</button>
      </div>
    </div>
  );
}

export default ProductCard;