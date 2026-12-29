import { useEffect, useMemo, useState } from "react";
import { ShopContext } from "./ShopContext";
import { parsePrice } from "../config/api";

const CART_KEY = "bto-cart";
const WISHLIST_KEY = "bto-wishlist";

function loadStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => loadStoredArray(CART_KEY));
  const [wishlist, setWishlist] = useState(() => loadStoredArray(WISHLIST_KEY));

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist]);

  const addToCart = (toy, quantity = 1) => {
    if (!toy?._id) return;
    const qtyToAdd = Math.max(1, Number.parseInt(quantity, 10) || 1);
    const maxStock = Math.max(1, Number(toy.availableQuantity || 99));

    setCart((prev) => {
      const existing = prev.find((item) => item._id === toy._id);
      if (existing) {
        return prev.map((item) =>
          item._id === toy._id
            ? {
                ...item,
                availableQuantity: toy.availableQuantity ?? item.availableQuantity,
                quantity: Math.min(maxStock, item.quantity + qtyToAdd),
              }
            : item
        );
      }
      return [
        ...prev,
        {
          _id: toy._id,
          productName: toy.productName,
          image: toy.image,
          subCategory: toy.subCategory,
          price: parsePrice(toy.price),
          availableQuantity: toy.availableQuantity ?? 99,
          sellerName: toy.sellerName || "",
          quantity: Math.min(maxStock, qtyToAdd),
        },
      ];
    });
  };

  const updateCartQuantity = (toyId, nextQty) => {
    const qty = Number.parseInt(nextQty, 10);
    if (!Number.isFinite(qty) || qty <= 0) {
      setCart((prev) => prev.filter((item) => item._id !== toyId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item._id !== toyId) return item;
        const maxStock = Math.max(1, Number(item.availableQuantity || 99));
        return { ...item, quantity: Math.min(maxStock, qty) };
      })
    );
  };

  const removeFromCart = (toyId) => {
    setCart((prev) => prev.filter((item) => item._id !== toyId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (toy) => {
    if (!toy?._id) return false;
    let added = false;
    setWishlist((prev) => {
      const exists = prev.some((item) => item._id === toy._id);
      if (exists) {
        added = false;
        return prev.filter((item) => item._id !== toy._id);
      }
      added = true;
      return [
        ...prev,
        {
          _id: toy._id,
          productName: toy.productName,
          image: toy.image,
          subCategory: toy.subCategory,
          price: parsePrice(toy.price),
          rating: toy.rating ?? 0,
          availableQuantity: toy.availableQuantity ?? 0,
          sellerName: toy.sellerName || "",
        },
      ];
    });
    return added;
  };

  const isInWishlist = (toyId) =>
    wishlist.some((item) => item._id === toyId);

  const removeFromWishlist = (toyId) => {
    setWishlist((prev) => prev.filter((item) => item._id !== toyId));
  };

  const value = useMemo(() => {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartSubtotal =
      Math.round(
        cart.reduce(
          (sum, item) => sum + parsePrice(item.price) * item.quantity,
          0
        ) * 100
      ) / 100;
    return {
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      wishlistCount: wishlist.length,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart, wishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopProvider;
