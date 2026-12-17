import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import api from "../../services/api";
import toast from "react-hot-toast";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80";

const CartPage = () => {
  const { cart, cartLoading, updateQuantity, removeFromCart, clearCartState } =
    useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setPlacingOrder(true);

    try {
      const res = await api.post("/orders", { shippingAddress });
      clearCartState();
      toast.success(res.data.message || "Order placed successfully!");
      navigate("/my-orders");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to place order. Try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cartLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
        <ShoppingCart className="w-7 h-7 text-orange-600" />
        Shopping Cart
      </h1>

      {cart.items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-slate-800">
            Your cart is empty
          </h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Looks like you haven&apos;t added any products yet.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Browse Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map(({ product, quantity, price, subtotal }) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <img
                  src={product.imageUrl || FALLBACK_IMAGE}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = FALLBACK_IMAGE;
                  }}
                  className="w-24 h-24 rounded-xl object-cover bg-stone-100 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${product._id}`}
                    className="font-semibold text-slate-900 hover:text-orange-600 transition-colors line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {product.category} • {product.stock} in stock
                  </p>
                  <p className="text-sm font-semibold text-slate-700 mt-2">
                    ₹{price.toLocaleString("en-IN")} each
                  </p>
                </div>

                {/* Quantity Controls + Subtotal */}
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stone-50">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product._id, quantity - 1)}
                      className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
                      title="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 text-sm font-semibold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      disabled={quantity >= product.stock}
                      onClick={() => updateQuantity(product._id, quantity + 1)}
                      className="p-2 text-slate-600 hover:text-slate-900 disabled:text-slate-300 cursor-pointer disabled:cursor-not-allowed"
                      title="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-right min-w-20">
                    <p className="text-xs text-slate-400">Subtotal</p>
                    <p className="font-bold text-slate-900">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product._id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <div className="lg:col-span-1">
            <form
              onSubmit={handlePlaceOrder}
              className="bg-white rounded-2xl border border-stone-200 p-6 sticky top-24 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm border-b border-stone-200 pb-4 mb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Items ({cart.totalItems})</span>
                  <span>₹{cart.totalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-5">
                <span className="font-semibold text-slate-900">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">
                  ₹{cart.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Shipping Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Enter delivery address (e.g., Hostel Block A, Room 102)"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                disabled={placingOrder}
                className="w-full py-3.5 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-semibold text-sm rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {placingOrder && <Loader2 className="w-4 h-4 animate-spin" />}
                {placingOrder ? "Confirming Order..." : "Place Order"}
              </button>

              <p className="text-[11px] text-slate-400 text-center mt-3">
                Final total and stock availability are verified on the server.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
