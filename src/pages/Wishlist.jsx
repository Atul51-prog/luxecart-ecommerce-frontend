import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <div className="wish-page">
      <h1>Wishlist Items</h1>

      {wishlistItems.length === 0 ? (
        <div className="empty-wish">
          <h2>Your Wishlist is empty</h2>
          <p>Add some products to see them here.</p>
        </div>
      ) : (
        <div className="wish-items">
          {wishlistItems.map((item) => (
            <div className="wish-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div className="wish-item-info">
                <h2>{item.title}</h2>
                <p>${item.price}</p>
              </div>

              <button onClick={() => removeFromWishlist(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;