import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
  Plus,
  ClipboardList,
  Store,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await api.get("/admin/dashboard");
        setData(res.data);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <AdminLayout title={`Good day, ${user?.name || "Admin"}!`}>
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {/* 4 KPI Summary Cards (Copper Dashboard Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Total Revenue */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Revenue
                </span>
                <div className="w-9 h-9 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                  <IndianRupee className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                ₹{data.stats.totalRevenue.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                From active customer orders
              </p>
            </div>

            {/* Total Orders */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Orders
                </span>
                <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-extrabold text-slate-900">
                  {data.stats.totalOrders}
                </p>
                {data.stats.processingOrders > 0 && (
                  <span className="text-[11px] font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                    {data.stats.processingOrders} processing
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                All placed orders
              </p>
            </div>

            {/* Total Products */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Products
                </span>
                <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                  <Package className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {data.stats.totalProducts}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Items in your catalog
              </p>
            </div>

            {/* Total Customers */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Customers
                </span>
                <div className="w-9 h-9 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {data.stats.totalCustomers}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Registered shoppers
              </p>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Quick Actions
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin/products/new"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </Link>
              <Link
                to="/admin/products"
                className="inline-flex items-center gap-2 bg-stone-50 hover:bg-stone-100 text-slate-700 border border-stone-200 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
              >
                <Package className="w-4 h-4 text-slate-500" />
                Manage Products
              </Link>
              <Link
                to="/admin/orders"
                className="inline-flex items-center gap-2 bg-stone-50 hover:bg-stone-100 text-slate-700 border border-stone-200 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
              >
                <ClipboardList className="w-4 h-4 text-slate-500" />
                Manage Orders
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-stone-50 hover:bg-stone-100 text-slate-700 border border-stone-200 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
              >
                <Store className="w-4 h-4 text-slate-500" />
                View Store
              </Link>
            </div>
          </div>

          {/* Bottom Panels: Recent Orders & Inventory Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders Panel */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Recent Orders</h2>
                <Link
                  to="/admin/orders"
                  className="text-xs font-semibold text-orange-600 hover:underline"
                >
                  View all →
                </Link>
              </div>

              {data.recentOrders.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No orders have been placed yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 text-[11px] uppercase text-slate-400 font-semibold border-b border-stone-200">
                      <tr>
                        <th className="px-5 py-3">Order</th>
                        <th className="px-4 py-3">Customer</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-5 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {data.recentOrders.map((order) => (
                        <tr key={order._id} className="hover:bg-stone-50/60">
                          <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-700">
                            #{order._id.slice(-5).toUpperCase()}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-slate-900 text-xs sm:text-sm">
                              {order.user?.name || "Customer"}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {order.items.length} item
                              {order.items.length !== 1 ? "s" : ""}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-slate-900">
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Inventory Alerts Panel */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Inventory Alerts
                </h2>
                <Link
                  to="/admin/products"
                  className="text-xs font-semibold text-orange-600 hover:underline"
                >
                  Manage →
                </Link>
              </div>

              {data.inventoryAlerts.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  All products are well stocked!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 text-[11px] uppercase text-slate-400 font-semibold border-b border-stone-200">
                      <tr>
                        <th className="px-5 py-3">Product</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Stock</th>
                        <th className="px-5 py-3">Level</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {data.inventoryAlerts.map((item) => (
                        <tr key={item._id} className="hover:bg-stone-50/60">
                          <td className="px-5 py-3.5 font-medium text-slate-900">
                            {item.name}
                          </td>
                          <td className="px-4 py-3.5 text-xs text-slate-500">
                            {item.category}
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-slate-700">
                            {item.stock} left
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge status={item.level} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminDashboardPage;
