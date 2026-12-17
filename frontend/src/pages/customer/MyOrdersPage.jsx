import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Loader2, ArrowRight } from "lucide-react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await api.get("/orders/my-orders");
        setOrders(res.data.orders);
      } catch (err) {
        setError("Could not load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
        <Package className="w-7 h-7 text-orange-600" />
        My Orders
      </h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm mb-6">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-slate-800">
            No orders placed yet
          </h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Once you place an order, you can track its status here.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm"
            >
              {/* Order Header */}
              <div className="bg-stone-50 px-5 py-3.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-400 block text-xs">
                      Order ID
                    </span>
                    <span className="font-mono font-semibold text-slate-800">
                      #{order._id.slice(-6).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-xs">Placed</span>
                    <span className="font-medium text-slate-700">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-xs">Total</span>
                    <span className="font-bold text-slate-900">
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <StatusBadge status={order.status} />
              </div>

              {/* Order Items */}
              <div className="p-5 divide-y divide-stone-100">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover bg-stone-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Qty: {item.quantity} × ₹
                          {item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <span className="text-sm font-bold text-slate-900 shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              {order.shippingAddress && (
                <div className="px-5 py-3 bg-stone-50/70 border-t border-stone-100 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    Delivery Address:
                  </span>{" "}
                  {order.shippingAddress}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
