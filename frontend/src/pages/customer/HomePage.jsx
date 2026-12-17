import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Sparkles,
  Loader2,
  PackageOpen,
} from "lucide-react";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";

const CATEGORIES = [
  { name: "Electronics", desc: "Earbuds, gadgets & accessories" },
  { name: "Clothing", desc: "Everyday essentials & apparel" },
  { name: "Accessories", desc: "Bags, watches & desk gear" },
  { name: "Home & Living", desc: "Desk lamps, mugs & decor" },
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const res = await api.get("/products");
        setProducts(res.data.products.slice(0, 4));
      } catch (err) {
        setError("Failed to load featured products.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-orange-50 via-stone-50 to-amber-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome to ShopEase Store
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              Smart everyday essentials, delivered to your door.
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mb-8">
              Browse curated tech gadgets, accessories, and lifestyle gear with
              real-time stock tracking and transparent server-verified pricing.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-colors"
              >
                Shop All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-slate-800 font-semibold px-6 py-3 rounded-xl border border-stone-300 transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-4">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Live Order Tracking
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Follow your order from Processing to Shipped and Delivered.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Secure Checkout
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Protected by JWT authentication and server-calculated totals.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Real-Time Inventory
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Stock availability is checked automatically before confirming
                orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Browse by Category
          </h2>
          <Link
            to="/products"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-orange-300 hover:shadow-sm transition-all group"
            >
              <h3 className="font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Featured Products
          </h2>
          <Link
            to="/products"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            Explore catalog →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-14">
            <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-4 rounded-xl">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
            <PackageOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="font-semibold text-slate-800">No products yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Log in as Admin to add products to your store.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
