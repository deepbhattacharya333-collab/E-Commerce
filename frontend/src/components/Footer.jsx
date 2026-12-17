import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-700">
          <div className="w-7 h-7 bg-orange-600 text-white rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-900">ShopEase</span>
          <span className="text-xs text-slate-400">• MERN Stack Project</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-slate-500">
          <Link to="/" className="hover:text-orange-600 transition-colors">
            Home
          </Link>
          <Link to="/products" className="hover:text-orange-600 transition-colors">
            Products
          </Link>
          <Link to="/cart" className="hover:text-orange-600 transition-colors">
            Cart
          </Link>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} ShopEase. Built for B.Tech 3rd Sem Assignment.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
