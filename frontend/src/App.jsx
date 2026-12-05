import { useState, useEffect } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", sku: "", category: "", price: "", quantity: "" });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchProducts = async () => {
    const res = await fetch(`${API}/api/products`);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), quantity: Number(form.quantity) };
    if (editingId) {
      await fetch(`${API}/api/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setEditingId(null);
    } else {
      await fetch(`${API}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setForm({ name: "", sku: "", category: "", price: "", quantity: "" });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await fetch(`${API}/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, sku: p.sku, category: p.category, price: p.price, quantity: p.quantity });
    setEditingId(p._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const lowStockCount = products.filter(p => p.quantity < 10).length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchesSearch = (p.name + p.sku + p.category).toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px", fontFamily: "Inter, Arial, sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        <h1 style={{ fontSize: "32px", margin: 0 }}>📦 StockMate</h1>
        <span style={{ background: "#111827", color: "white", padding: "6px 12px", borderRadius: "20px", fontSize: "13px" }}>
          {products.length} products • ₹{totalValue.toLocaleString("en-IN")} total value
        </span>
      </div>
      <p style={{ color: "#64748b", marginTop: "4px" }}>Manage your inventory in real-time</p>

      {lowStockCount > 0 && (
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", padding: "12px 16px", borderRadius: "10px", margin: "16px 0", fontWeight: "600" }}>
          ⚠️ {lowStockCount} product{lowStockCount > 1 ? "s" : ""} running low! Restock soon.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={inputStyle} />
        <input placeholder="SKU" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} required style={inputStyle} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required style={inputStyle} />
        <input type="number" placeholder="Price ₹" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required style={inputStyle} />
        <input type="number" placeholder="Qty" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required style={inputStyle} />
        <button type="submit" style={{ background: editingId ? "#f59e0b" : "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "700" }}>
          {editingId ? "Update Product" : "+ Add Product"}
        </button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: "", sku: "", category: "", price: "", quantity: "" }); }} style={{ background: "#e5e7eb", border: "none", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}>Cancel</button>}
      </form>

      <div style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
        <input placeholder="🔍 Search by name, SKU, category..." value={search} onChange={e => setSearch(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "220px" }} />
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} style={inputStyle}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ background: "#f1f5f9", textAlign: "left" }}>
            <th style={thStyle}>Name</th><th style={thStyle}>SKU</th><th style={thStyle}>Category</th><th style={thStyle}>Price</th><th style={thStyle}>Qty</th><th style={thStyle}>Status</th><th style={thStyle}>Action</th>
          </tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p._id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={tdStyle}><b>{p.name}</b></td>
                <td style={tdStyle}>{p.sku}</td>
                <td style={tdStyle}><span style={{ background: "#eff6ff", color: "#1d4ed8", padding: "4px 8px", borderRadius: "12px", fontSize: "12px" }}>{p.category}</span></td>
                <td style={tdStyle}>₹{p.price}</td>
                <td style={tdStyle}>{p.quantity}</td>
                <td style={tdStyle}>
                  {p.quantity === 0 ? <span style={badge("#fef2f2", "#dc2626")}>Out of Stock</span>
                  : p.quantity < 10 ? <span style={badge("#fef3c7", "#d97706")}>⚠️ Low Stock</span>
                  : <span style={badge("#dcfce7", "#16a34a")}>In Stock</span>}
                </td>
                <td style={tdStyle}>
                  <button onClick={() => handleEdit(p)} style={btn("#f59e0b")}>Edit</button>{" "}
                  <button onClick={() => handleDelete(p._id)} style={btn("#ef4444")}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ textAlign: "center", padding: "24px", color: "#64748b" }}>No products found. Try a different search.</p>}
      </div>
    </div>
  );
}

const inputStyle = { padding: "10px 12px", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "14px", outline: "none" };
const thStyle = { padding: "12px 16px", fontSize: "12px", color: "#64748b", textTransform: "uppercase" };
const tdStyle = { padding: "12px 16px", fontSize: "14px" };
const badge = (bg, color) => ({ background: bg, color, padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "600" });
const btn = (bg) => ({ background: bg, color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "13px" });

export default App;
