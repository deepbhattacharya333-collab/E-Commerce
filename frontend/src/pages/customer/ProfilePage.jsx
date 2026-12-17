import { Link } from "react-router-dom";
import { User, Mail, Shield, Package, ShoppingCart, LayoutDashboard } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const ProfilePage = () => {
  const { user, isAdmin } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 h-28" />
        <div className="px-6 sm:px-8 pb-8">
          <div className="-mt-12 mb-5 flex items-end justify-between flex-wrap gap-4">
            <div className="w-24 h-24 rounded-2xl bg-white p-1.5 shadow-md border border-stone-200">
              <div className="w-full h-full bg-orange-100 text-orange-700 rounded-xl flex items-center justify-center text-3xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-orange-50 text-orange-700 border border-orange-200">
              <Shield className="w-3.5 h-3.5" />
              {user?.role}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900">{user?.name}</h1>

          <div className="mt-4 space-y-2.5 text-sm text-slate-600">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <User className="w-4 h-4 text-slate-400" />
              <span>Account Role: {user?.role}</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/my-orders"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-stone-300 hover:bg-stone-50 text-sm font-semibold text-slate-700 transition-colors"
            >
              <Package className="w-4 h-4 text-orange-600" />
              View My Orders
            </Link>
            <Link
              to="/cart"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-stone-300 hover:bg-stone-50 text-sm font-semibold text-slate-700 transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-orange-600" />
              Go to Cart
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className="sm:col-span-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Open Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
