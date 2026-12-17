import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Minus,
  Plus,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products/${id}`);
        setProduct(res.data.product);
      } catch (err) {
        setError(err.response?.data?.message || "Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to add products to your cart");
      navigate("/login");
      return;
    }

    setAdding(true);
    await addToCart(product._id, quantity);
    setAdding(false);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-red-600 font-medium mb-4">{error}</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-orange-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Product Image */}
        <div className="bg-stone-100 aspect-square md:aspect-auto">
          <img
            src={product.imageUrl || FALLBACK_IMAGE}
            alt={product.name}
            onError={(e) => {
              e.target.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover max-h-[500px]"
          />
        </div>

        {/* Product Details */}
        <div className="p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full border border-orange-200 mb-4">
              {product.category}
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              {product.name}
            </h1>

            <p className="text-3xl font-extrabold text-slate-900 mb-5">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            {/* Stock Indicator */}
            <div className="mb-6">
              {isOutOfStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600">
                  <XCircle className="w-4 h-4" />
                  Out of Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  In Stock ({product.stock} available)
                </span>
              )}
            </div>

            <div className="border-t border-stone-200 pt-5 mb-8">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Description
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          {/* Quantity Selector + Add to Cart */}
          <div className="space-y-4">
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700">
                  Quantity:
                </span>
                <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stone-50">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-semibold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="p-2.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || adding}
              className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                isOutOfStock
                  ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                  : "bg-orange-600 hover:bg-orange-700 text-white shadow-sm cursor-pointer"
              }`}
            >
              {adding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
              {isOutOfStock
                ? "Currently Out of Stock"
                : adding
                ? "Adding to Cart..."
                : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
