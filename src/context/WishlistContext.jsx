import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlistItems");

    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  function addToWishlist(product) {
    const existingProduct = wishlistItems.find((item) => item.id === product.id);

    if (existingProduct) {
      return;
    }

    setWishlistItems([...wishlistItems, product]);
  }

  function removeFromWishlist(id) {
    const updatedWishlist = wishlistItems.filter((item) => item.id !== id);

    setWishlistItems(updatedWishlist);
  }

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}