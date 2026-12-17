import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ClipboardList,
  Store,
  LogOut,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

// Admin Layout inspired by the "Copper" dashboard in the assignment PDF
const AdminLayout = ({ title, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/login");
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? "bg-orange-50 text-orange-600 font-semibold border border-orange-200/70"
        : "text-slate-600 hover:bg-stone-100 hover:text-slate-900"
    }`;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-stone-200 w-64">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-stone-200">
        <Link to="/admin" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-orange-600 text-white rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold text-slate-900">
            Shop<span className="text-orange-600">Ease</span>
          </span>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-slate-500 hover:bg-stone-100 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Admin Badge Card */}
      <div className="px-4 py-4 border-b border-stone-100">
        <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-xl border border-stone-200/80">
          <div className="w-9 h-9 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {user?.name}
            </p>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
              Admin
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Overview
          </p>
          <NavLink
            to="/admin"
            end
            onClick={() => setSidebarOpen(false)}
            className={navItemClass}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </NavLink>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Catalog
          </p>
          <div className="space-y-1">
            <NavLink
              to="/admin/products"
              end
              onClick={() => setSidebarOpen(false)}
              className={navItemClass}
            >
              <Package className="w-4 h-4" />
              Manage Products
            </NavLink>
            <NavLink
              to="/admin/products/new"
              onClick={() => setSidebarOpen(false)}
              className={navItemClass}
            >
              <PlusCircle className="w-4 h-4" />
              Add Product
            </NavLink>
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Commerce
          </p>
          <NavLink
            to="/admin/orders"
            onClick={() => setSidebarOpen(false)}
            className={navItemClass}
          >
            <ClipboardList className="w-4 h-4" />
            Manage Orders
          </NavLink>
        </div>
      </nav>

      {/* Bottom Links */}
      <div className="p-3 border-t border-stone-200 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-stone-100 hover:text-slate-900 transition-colors"
        >
          <Store className="w-4 h-4" />
          View Storefront
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 h-full">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Greeting Header (Copper style) */}
        <header className="bg-white border-b border-stone-200 px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-stone-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                {title || `Good day, ${user?.name}!`}
              </h1>
              <p className="text-xs text-slate-500">{today}</p>
            </div>
          </div>

          <Link
            to="/admin/products/new"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Quick Add Product
          </Link>
        </header>

        <main className="p-4 sm:p-8 flex-1 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
