import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]); // store all placed orders
  const [lastOrder, setLastOrder] = useState(null); // keep track of last placed order

  const getIdentifier = (item) => (item.id ? item.id : item.title);

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existingProduct = prev.find(
        (item) => getIdentifier(item) === getIdentifier(product)
      );
      if (existingProduct) {
        return prev.map((item) =>
          getIdentifier(item) === getIdentifier(product)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove product from cart
  const removeFromCart = (product) => {
    setCart((prev) =>
      prev
        .map((item) =>
          getIdentifier(item) === getIdentifier(product)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Place order
  const placeOrder = (paymentDetails) => {
    if (cart.length === 0) return;
    const newOrder = {
      id: "ORD" + Math.floor(Math.random() * 100000),
      date: new Date().toLocaleDateString(),
      status: "Processing",
      items: [...cart],
      payment: paymentDetails,
    };
    setOrders((prev) => [newOrder, ...prev]); // add to orders
    setLastOrder(newOrder); // save last order
    setCart([]); // clear cart after placing order
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, orders, placeOrder, lastOrder }}
    >
      {children}
    </CartContext.Provider>
  );
};
