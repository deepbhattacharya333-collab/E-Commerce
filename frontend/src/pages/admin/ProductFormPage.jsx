import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../services/api";
import toast from "react-hot-toast";

const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Accessories",
  "Home & Living",
  "Books",
];

const ProductFormPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    stock: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditing) return;

    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        const p = res.data.product;
        setForm({
          name: p.name,
          description: p.description,
          price: p.price,
          category: p.category,
          stock: p.stock,
          imageUrl: p.imageUrl,
        });
      } catch (err) {
        toast.error("Could not load product");
        navigate("/admin/products");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEditing, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (isEditing) {
        await api.put(`/products/${id}`, payload);
        toast.success("Product updated successfully!");
      } else {
        await api.post("/products", payload);
        toast.success("Product added successfully!");
      }

      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title={isEditing ? "Edit Product" : "Add New Product"}>
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-orange-600 mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
        </div>
      ) : (
        <div className="max-w-2xl bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Wireless Earbuds"
                className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  required
                  value={form.price}
                  onChange={handleChange}
                  placeholder="1299"
                  className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  required
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="25"
                  className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Image URL
              </label>
              <input
                type="url"
                name="imageUrl"
                required
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {form.imageUrl && (
                <div className="mt-3">
                  <p className="text-xs text-slate-400 mb-1.5">Image Preview:</p>
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="w-28 h-28 rounded-xl object-cover border border-stone-200 bg-stone-50"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                rows={4}
                required
                value={form.description}
                onChange={handleChange}
                placeholder="Describe key features, material, or specifications..."
                className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Link
                to="/admin/products"
                className="px-5 py-2.5 text-sm font-medium border border-stone-300 rounded-xl text-slate-700 hover:bg-stone-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white rounded-xl shadow-sm cursor-pointer transition-colors"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {saving
                  ? "Saving..."
                  : isEditing
                  ? "Update Product"
                  : "Create Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};

export default ProductFormPage;
