import { useState, useEffect } from "react";

const API_URL = "https://stockmate-backend-ocn1.onrender.com/api/products";

const AUTH_URL = "https://stockmate-backend-ocn1.onrender.com/api/auth/login";

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [form, setForm] = useState({ name: "", sku: "", category: "", price: "", quantity: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
     
  const fetchProducts = async () => {
  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();

    setProducts(
      Array.isArray(data)
        ? data
        : data.products || data.data || []
    );

  } catch (error) {
    console.error("Fetch products error:", error);
    setProducts([]);
  }
};

  useEffect(() => { fetchProducts(); }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(AUTH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setShowLogin(false);
        setLoginForm({ email: "", password: "" });
      } else setLoginError(data.message || "Login failed");
    } catch { setLoginError("Server error"); }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!token) {
    setShowLogin(true);
    return;
  }

  setLoading(true);

  try {
    const payload = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity)
    };

    const url = editingId
      ? `${API_URL}/${editingId}`
      : API_URL;

    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Unable to save product");
    }

    setForm({
      name: "",
      sku: "",
      category: "",
      price: "",
      quantity: ""
    });

    setEditingId(null);

    await fetchProducts();

    alert(
      editingId
        ? "Product updated successfully!"
        : "Product added successfully!"
    );

  } catch (error) {
    console.error("Product save error:", error);
    alert(error.message);

  } finally {
    setLoading(false);
  }
};
   

  const handleEdit = (p) => {
    if (!token) return setShowLogin(true);
    setForm({ name: p.name, sku: p.sku, category: p.category || "", price: p.price, quantity: p.quantity });
    setEditingId(p._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

 const handleDelete = async (id) => {

  if (!token) {
    setShowLogin(true);
    return;
  }

  if (!window.confirm("Are you sure you want to delete this product?")) {
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Unable to delete product");
    }

    await fetchProducts();

    alert("Product deleted successfully!");

  } catch (error) {
    console.error("Delete product error:", error);
    alert(error.message);
  }
};

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku || "").toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "All" || p.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const categories = ["All", ...new Set(products.map(p => p.category).filter(Boolean))];
  const totalValue = products.reduce((s, p) => s + (p.price * p.quantity), 0);
  const lowStockCount = products.filter(p => p.quantity < 10).length;

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "system-ui", padding: "20px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <h1 style={{ fontSize: "32px", margin: 0 }}>📦 StockMate</h1>
            <p style={{ color: "#64748b", margin: "4px 0 20px" }}>Smart Inventory Management</p>
          </div>
          {token ? (
            <button onClick={logout} style={{ background: "#ef4444", color: "white", border: "none", padding: "10px 18px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Logout 🔓</button>
          ) : (
            <button onClick={() => setShowLogin(true)} style={{ background: "#4f46e5", color: "white", border: "none", padding: "10px 18px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Login 🔒</button>
          )}
        </div>

        {!token && <div style={{ background: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "16px", textAlign: "center" }}>👀 Viewing as Guest - <b>Login to Add / Edit / Delete</b></div>}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "12px", marginBottom: "20px" }}>
          <div style={{ background: "white", padding: "16px", borderRadius: "12px" }}><div>📦 Total Products</div><b style={{ fontSize: "24px" }}>{products.length}</b></div>
          <div style={{ background: "white", padding: "16px", borderRadius: "12px" }}><div>💰 Total Value</div><b style={{ fontSize: "24px" }}>₹{totalValue.toLocaleString()}</b></div>
          <div style={{ background: "white", padding: "16px", borderRadius: "12px" }}><div>⚠️ Low Stock</div><b style={{ fontSize: "24px", color: "#ef4444" }}>{lowStockCount}</b></div>
        </div>

        {token && (
          <form onSubmit={handleSubmit} style={{ background: "white", padding: "20px", borderRadius: "12px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "10px", marginBottom: "20px" }}>
            <input required placeholder="Product Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input required placeholder="SKU *" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input required type="number" placeholder="Price *" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input required type="number" placeholder="Quantity *" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <button style={{ background: editingId ? "#f59e0b" : "#4f46e5", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>{loading ? "Saving..." : editingId ? "Update Product" : "+ Add Product"}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: "", sku: "", category: "", price: "", quantity: "" }); }} style={{ background: "#e2e8f0", border: "none", borderRadius: "8px", cursor: "pointer" }}>Cancel</button>}
          </form>
        )}

        <div style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
          <input placeholder="🔍 Search by name or SKU..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: "200px", padding: "11px", borderRadius: "8px", border: "1px solid #ddd" }} />
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} style={{ padding: "11px", borderRadius: "8px", border: "1px solid #ddd" }}>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
        </div>

        <div style={{ background: "white", borderRadius: "12px", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: "#f8fafc", textAlign: "left" }}><th style={{ padding: "12px" }}>Product</th><th style={{ padding: "12px" }}>SKU</th><th style={{ padding: "12px" }}>Price</th><th style={{ padding: "12px" }}>Qty</th><th style={{ padding: "12px" }}>Status</th><th style={{ padding: "12px" }}>Actions</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p._id} style={{ borderTop: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "12px" }}><b>{p.name}</b><br /><span style={{ color: "#64748b", fontSize: "12px" }}>{p.category}</span></td>
                  <td style={{ padding: "12px" }}>{p.sku}</td>
                  <td style={{ padding: "12px" }}>₹{p.price}</td>
                  <td style={{ padding: "12px" }}>{p.quantity}</td>
                  <td style={{ padding: "12px" }}>{p.quantity < 10 ? <span style={{ background: "#fee2e2", color: "#dc2626", padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" }}>⚠️ Low Stock</span> : <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" }}>In Stock</span>}</td>
                  <td style={{ padding: "12px" }}>
                    {token ? <><button onClick={() => handleEdit(p)} style={{ background: "#e0e7ff", border: "none", padding: "6px 10px", borderRadius: "6px", cursor: "pointer", marginRight: "6px" }}>✏️ Edit</button><button onClick={() => handleDelete(p._id)} style={{ background: "#fee2e2", border: "none", padding: "6px 10px", borderRadius: "6px", cursor: "pointer" }}>🗑️ Delete</button></> : <span style={{ color: "#94a3b8", fontSize: "12px" }}>Login to edit</span>}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" style={{ padding: "30px", textAlign: "center", color: "#94a3b8" }}>No products found</td></tr>}
            </tbody>
          </table>
        </div>

        {showLogin && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99 }}>
            <form onSubmit={handleLogin} style={{ background: "white", padding: "28px", borderRadius: "14px", width: "320px" }}>
              <h2 style={{ marginTop: 0 }}>🔒 Admin Login</h2>
              <input required type="email" placeholder="Email" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} style={{ width: "100%", padding: "11px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #ddd", boxSizing: "border-box" }} />
              <input required type="password" placeholder="Password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} style={{ width: "100%", padding: "11px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #ddd", boxSizing: "border-box" }} />
              {loginError && <div style={{ color: "red", fontSize: "13px", marginBottom: "10px" }}>{loginError}</div>}
              <button style={{ width: "100%", background: "#4f46e5", color: "white", border: "none", padding: "11px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>Login</button>
              <button type="button" onClick={() => setShowLogin(false)} style={{ width: "100%", background: "transparent", border: "none", padding: "10px", cursor: "pointer", color: "#64748b" }}>Cancel</button>
              <p style={{ fontSize: "11px", color: "#94a3b8", textAlign: "center" }}>Demo: admin@stockmate.com / stock123</p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
