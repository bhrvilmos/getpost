import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // State for Customers
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [customerById, setCustomerById] = useState(null);
  const [newCustomerName, setNewCustomerName] = useState("");

  // State for Products
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [productById, setProductById] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: "", price: "" });

  // Fetch all customers
  const fetchCustomers = async () => {
    const res = await fetch("https://localhost:7242/api/Customers");
    setCustomers(await res.json());
  };

  // Fetch customer by ID
  const fetchCustomerById = async () => {
    if (!customerId) return;
    try {
      const res = await fetch(`https://localhost:7242/api/Customers/${customerId}`);
      if (!res.ok) {
        setCustomerById({ error: `Error ${res.status}: ${res.statusText}` });
        return;
      }
      const data = await res.json();
      setCustomerById(data);
    } catch (err) {
      setCustomerById({ error: 'Invalid JSON or network error' });
    }
  };

  // Add new customer
  const addCustomer = async () => {
    if (!newCustomerName) return;
    const res = await fetch("https://localhost:7242/api/Customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCustomerName })
    });
    if (res.ok) fetchCustomers();
    setNewCustomerName("");
  };

  // Update customer
  const [editCustomerId, setEditCustomerId] = useState("");
  const [editCustomerName, setEditCustomerName] = useState("");
  const updateCustomer = async () => {
    if (!editCustomerId || !editCustomerName) return;
    const res = await fetch(`https://localhost:7242/api/Customers/${editCustomerId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editCustomerId, name: editCustomerName })
    });
    if (res.ok) fetchCustomers();
    setEditCustomerId("");
    setEditCustomerName("");
  };

  // Delete customer
  const deleteCustomer = async (id) => {
    const res = await fetch(`https://localhost:7242/api/Customers/${id}`, {
      method: "DELETE"
    });
    if (res.ok) fetchCustomers();
  };

  // Fetch all products
  const fetchProducts = async () => {
    const res = await fetch("https://localhost:7242/api/Products");
    setProducts(await res.json());
  };

  // Fetch product by ID
  const fetchProductById = async () => {
    if (!productId) return;
    const res = await fetch(`https://localhost:7242/api/Products/${productId}`);
    setProductById(await res.json());
  };

  // Add new product
  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price) return;
    const res = await fetch("https://localhost:7242/api/Products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newProduct.name, price: parseFloat(newProduct.price) })
    });
    if (res.ok) fetchProducts();
    setNewProduct({ name: "", price: "" });
  };

  // Update product
  const [editProductId, setEditProductId] = useState("");
  const [editProductName, setEditProductName] = useState("");
  const [editProductPrice, setEditProductPrice] = useState("");
  const updateProduct = async () => {
    if (!editProductId || !editProductName || !editProductPrice) return;
    const res = await fetch(`https://localhost:7242/api/Products/${editProductId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editProductId, name: editProductName, price: parseFloat(editProductPrice) })
    });
    if (res.ok) fetchProducts();
    setEditProductId("");
    setEditProductName("");
    setEditProductPrice("");
  };

  // Delete product
  const deleteProduct = async (id) => {
    const res = await fetch(`https://localhost:7242/api/Products/${id}`, {
      method: "DELETE"
    });
    if (res.ok) fetchProducts();
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logos">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <p className="subtitle"></p>
      </header>

      <main className="app-main">
        <div className="top-card">
          <div className="controls">
            <button onClick={() => setCount((count) => count + 1)} className="btn primary">count is {count}</button>
            
          </div>
        </div>

        <div className="panels">
          <section className="panel">
            <h2>Customers</h2>
            <div className="panel-actions">
              <button onClick={fetchCustomers} className="btn">List Customers</button>
            </div>

            <ul className="item-list">
              {customers.map(c => (
                <li key={c.id} className="item">
                  <div className="item-main">{c.name} <span className="muted">(ID: {c.id})</span></div>
                  <div className="item-actions">
                    <button onClick={() => deleteCustomer(c.id)} className="btn danger">Törlés</button>
                    <button onClick={() => { setEditCustomerId(c.id); setEditCustomerName(c.name); }} className="btn success">Szerkesztés</button>
                  </div>
                </li>
              ))}
            </ul>

            {editCustomerId && (
              <div className="edit-box">
                <h4>Szerkesztés</h4>
                <input placeholder="Új név" value={editCustomerName} onChange={e => setEditCustomerName(e.target.value)} />
                <div className="edit-actions">
                  <button onClick={updateCustomer} className="btn success">Mentés</button>
                  <button onClick={() => { setEditCustomerId(""); setEditCustomerName(""); }} className="btn">Mégse</button>
                </div>
              </div>
            )}

            <div className="lookup">
              <input placeholder="Customer ID" value={customerId} onChange={e => setCustomerId(e.target.value)} />
              <button onClick={fetchCustomerById} className="btn">Get Customer by ID</button>
              {customerById && (
                <div className="lookup-result">
                  {customerById.error
                    ? <span className="error">{customerById.error}</span>
                    : <span className="success-text">Result: {customerById.name} (ID: {customerById.id})</span>
                  }
                </div>
              )}
            </div>

            <div className="add-row">
              <input placeholder="New Customer Name" value={newCustomerName} onChange={e => setNewCustomerName(e.target.value)} />
              <button onClick={addCustomer} className="btn primary">Add Customer</button>
            </div>
          </section>

          <section className="panel">
            <h2>Products</h2>
            <div className="panel-actions">
              <button onClick={fetchProducts} className="btn">List Products</button>
            </div>

            <ul className="item-list">
              {products.map(p => (
                <li key={p.id} className="item">
                  <div className="item-main">{p.name} <span className="muted">- {p.price} Ft (ID: {p.id})</span></div>
                  <div className="item-actions">
                    <button onClick={() => deleteProduct(p.id)} className="btn danger">Törlés</button>
                    <button onClick={() => { setEditProductId(p.id); setEditProductName(p.name); setEditProductPrice(p.price); }} className="btn success">Szerkesztés</button>
                  </div>
                </li>
              ))}
            </ul>

            {editProductId && (
              <div className="edit-box">
                <h4>Szerkesztés</h4>
                <input placeholder="Új név" value={editProductName} onChange={e => setEditProductName(e.target.value)} />
                <input placeholder="Új ár" type="number" value={editProductPrice} onChange={e => setEditProductPrice(e.target.value)} />
                <div className="edit-actions">
                  <button onClick={updateProduct} className="btn success">Mentés</button>
                  <button onClick={() => { setEditProductId(""); setEditProductName(""); setEditProductPrice(""); }} className="btn">Mégse</button>
                </div>
              </div>
            )}

            <div className="lookup">
              <input placeholder="Product ID" value={productId} onChange={e => setProductId(e.target.value)} />
              <button onClick={fetchProductById} className="btn">Get Product by ID</button>
              {productById && (
                <div className="lookup-result">
                  <span className="success-text">Result: {productById.name} - {productById.price} Ft (ID: {productById.id})</span>
                </div>
              )}
            </div>

            <div className="add-row">
              <input placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
              <input placeholder="Product Price" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
              <button onClick={addProduct} className="btn primary">Add Product</button>
            </div>
          </section>
        </div>
      </main>

      
    </div>
  )
}

export default App