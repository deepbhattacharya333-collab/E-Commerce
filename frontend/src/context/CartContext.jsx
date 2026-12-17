import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const EMPTY_CART = { items: [], totalItems: 0, totalAmount: 0 };

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(false);

  // Load cart from backend whenever user logs in, or reset on logout
  const fetchCart = async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return;
    }

    try {
      setCartLoading(true);
      const res = await api.get("/cart");
      setCart(res.data.cart);
    } catch (err) {
      console.error("Failed to fetch cart:", err.message);
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const res = await api.post("/cart", { productId, quantity });
      setCart(res.data.cart);
      toast.success(res.data.message || "Added to cart!");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Could not add item to cart.";
      toast.error(msg);
      return false;
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const res = await api.put(`/cart/${productId}`, { quantity });
      setCart(res.data.cart);
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Could not update quantity.";
      toast.error(msg);
      return false;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await api.delete(`/cart/${productId}`);
      setCart(res.data.cart);
      toast.success("Item removed from cart");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Could not remove item.";
      toast.error(msg);
      return false;
    }
  };

  const clearCartState = () => {
    setCart(EMPTY_CART);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartLoading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCartState,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
