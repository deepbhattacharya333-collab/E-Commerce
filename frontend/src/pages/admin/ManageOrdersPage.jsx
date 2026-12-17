import { useEffect, useState } from "react";
import { Loader2, ClipboardList } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../services/api";
import toast from "react-hot-toast";

const ORDER_STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];

const ManageOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/orders");
      setOrders(res.data.orders);
    } catch (err) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      const res = await api.patch(`/orders/${orderId}/status`, {
        status: newStatus,
      });
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? res.data.order : order))
      );
      toast.success(`Order updated to ${newStatus}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminLayout title="Manage Orders">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">
            All Customer Orders ({orders.length})
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="font-semibold text-slate-800">No orders yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Customer orders will appear here once placed.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-[11px] uppercase text-slate-400 font-semibold border-b border-stone-200">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Items</th>
                  <th className="px-4 py-3.5">Total</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-stone-50/70">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700">
                      #{order._id.slice(-6).toUpperCase()}
                      <p className="text-[11px] font-sans font-normal text-slate-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-slate-900">
                        {order.user?.name || "Unknown"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {order.user?.email || ""}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600 max-w-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx}>
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-4 font-bold text-slate-900">
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="px-3 py-1.5 text-xs font-medium border border-stone-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageOrdersPage;
