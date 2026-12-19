
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shopzy-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [selectedCoupon, setSelectedCoupon] = useState(() => {
  try {
    const savedCoupon = localStorage.getItem("shopzy-coupon");
    return savedCoupon ? JSON.parse(savedCoupon) : null;
  } catch {
    return null;
  }
});

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("shopzy-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Save selected coupon
useEffect(() => {
  if (selectedCoupon) {
    localStorage.setItem(
      "shopzy-coupon",
      JSON.stringify(selectedCoupon)
    );
  } else {
    localStorage.removeItem("shopzy-coupon");
  }
}, [selectedCoupon]);

// Apply coupon
const applyCoupon = (coupon) => {
  setSelectedCoupon(coupon);
};

// Remove coupon
const removeCoupon = () => {
  setSelectedCoupon(null);
};

  // Add product to cart
  const addToCart = (product, variant) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === product.id &&
          item.selectedVariant === variant
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id &&
          item.selectedVariant === variant
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          selectedVariant: variant,
          quantity: 1,
        },
      ];
    });
  };

  // Update quantity
  const updateQuantity = (id, variant, quantity) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id && item.selectedVariant === variant
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove product
  const removeFromCart = (id, variant) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) =>
          !(item.id === id && item.selectedVariant === variant)
      )
    );
  };

  // Change selected variant
  const updateVariant = (id, oldVariant, newVariant) => {
    setCartItems((previousItems) => {
      const currentItem = previousItems.find(
        (item) => item.id === id &&
          item.selectedVariant === oldVariant
      );

      if (!currentItem) return previousItems;

      const existingItem = previousItems.find(
        (item) => item.id === id &&
          item.selectedVariant === newVariant
      );

      if (existingItem && oldVariant !== newVariant) {
        return previousItems
          .filter((item) => item !== currentItem)
          .map((item) =>
            item.id === id && item.selectedVariant === newVariant
              ? { ...item, quantity: item.quantity + currentItem.quantity }
              : item
          );
      }

      return previousItems.map((item) =>
        item === currentItem
          ? { ...item, selectedVariant: newVariant }
          : item
      );
    });
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        updateVariant,
        clearCart,
        selectedCoupon,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
