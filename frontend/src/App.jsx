import { useState, useEffect } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", sku: "", category: "", price: "", quantity: "" });

  const fetchProducts = async () => {
    const res = await fetch("https://stockmate-backend-ocn1.onrender.com/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("https://stockmate-backend-ocn1.onrender.com/api/products",{
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: Number(form.price), quantity: Number(form.quantity) }),
    });
    setForm({ name: "", sku: "", category: "", price: "", quantity: "" });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await fetch(`https://stockmate-backend-ocn1.onrender.com/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto", fontFamily: "Arial" }}>
      <h1>📦 StockMate - Inventory</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input placeholder="SKU" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} required />
        <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <input type="number" placeholder="Qty" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
        <button type="submit">Add Product</button>
      </form>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th>Name</th><th>SKU</th><th>Category</th><th>Price</th><th>Qty</th><th>Action</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td><td>{p.sku}</td><td>{p.category}</td><td>₹{p.price}</td><td>{p.quantity}</td>
              <td><button onClick={() => handleDelete(p._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length === 0 && <p>No products yet. Add one above!</p>}
    </div>
  );
}

export default App;