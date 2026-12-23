import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

const API = "http://localhost:5000/api";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image?: string;
  imageUrl?: string;
}

interface CartItem {
  product: Product | null;
  qty: number;
}

interface ProductFormData {
  name: string;
  category: string;
  price: string | number;
  stock: string | number;
  image: string;
}

const imageFallback: Record<string, string> = {
  rice: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500",
  milk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
  smartphone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  "t-shirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
  notebook: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500",
  headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  soap: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500",
  sugar: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500",
};

function getFallbackImage(product: Product): string {
  const name = (product?.name || "").toLowerCase();
  const key = Object.keys(imageFallback).find(item => name.includes(item));

  return (key ? imageFallback[key] : undefined) ||
    "https://placehold.co/500x350?text=Product";
}

function getImage(product: Product): string {
  const name = (product?.name || "").toLowerCase().trim();
  const matchedKey = Object.keys(imageFallback).find(key => name.includes(key));

  return (matchedKey ? imageFallback[matchedKey] : undefined) ||
    product?.image?.trim() ||
    product?.imageUrl?.trim() ||
    "https://placehold.co/500x350?text=Product";
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // Product form states
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    category: "Grocery",
    price: "",
    stock: "",
    image: ""
  });

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Grocery",
    "Books",
    "Home"
  ];

  const showMessage = (text: string, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const getErrorMessage = (error: unknown): string => {
    return error instanceof Error ? error.message : "Something went wrong";
  };

  const loadProducts = async () => {
    const response = await fetch(`${API}/products`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Products loading failed");
    }

    setProducts(Array.isArray(data) ? data : data.products || []);
  };

  const loadCart = async () => {
    const response = await fetch(`${API}/cart`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Cart loading failed");
    }

    setCart(Array.isArray(data) ? data : data.cart || []);
  };

  useEffect(() => {
    loadProducts().catch(error =>
      showMessage(getErrorMessage(error), "error")
    );

    loadCart().catch(error =>
      showMessage(getErrorMessage(error), "error")
    );
  }, []);

  // Open Add Product form
  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      category: "Grocery",
      price: "",
      stock: "",
      image: ""
    });
    setShowForm(true);
  };

  // Open Edit Product form
  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      category: product.category || "Grocery",
      price: product.price ?? "",
      stock: product.stock ?? "",
      image: product.image || product.imageUrl || ""
    });
    setShowForm(true);
  };

  // Add or Update Product
  const saveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const url = editingProduct
        ? `${API}/products/${editingProduct._id}`
        : `${API}/products`;

      const response = await fetch(url, {
        method: editingProduct ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          category: formData.category,
          price: Number(formData.price),
          stock: Number(formData.stock),
          image: formData.image.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product save failed");
      }

      await loadProducts();
      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        name: "",
        category: "Grocery",
        price: "",
        stock: "",
        image: ""
      });

      showMessage(
        editingProduct ? "Product updated successfully!" : "Product added successfully!"
      );
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  // Delete Product
  const deleteProduct = async (product: Product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API}/products/${product._id}`,
        { method: "DELETE" }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product delete failed");
      }

      await loadProducts();
      await loadCart();
      showMessage("Product deleted successfully!");
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  const addToCart = async (product: Product) => {
    try {
      const response = await fetch(`${API}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product._id })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add product");
      }

      await loadCart();
      showMessage(`${product.name} added to cart!`);
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  const changeQuantity = async (productId: string, qty: number) => {
    try {
      const response = await fetch(`${API}/cart/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qty })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      await loadCart();
      showMessage("Cart updated!");
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  const removeItem = async (productId: string) => {
    try {
      const response = await fetch(`${API}/cart/${productId}`, {
        method: "DELETE"
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Remove failed");
      }

      await loadCart();
      showMessage("Item removed from cart!");
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  const checkout = async () => {
    try {
      const response = await fetch(`${API}/cart/checkout`, {
        method: "POST"
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Checkout failed");
      }

      await loadProducts();
      await loadCart();
      showMessage(`Order placed successfully! Total: ₹${data.total}`);
      setShowCart(false);
    } catch (error) {
      showMessage(getErrorMessage(error), "error");
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const cartTotal = cart.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.qty;
  }, 0);

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">MiniMart 🛍️</h2>
        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart ({cartCount})
        </button>
      </nav>

      <section className="hero">
        <h1>Welcome to MiniMart!</h1>
        <p>Everything you need, all in one place.</p>
      </section>

      <main className="container">
        {message && (
          <div className={`message ${messageType}`}>
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        {showCart ? (
          <section className="cart-section">
            <div className="cart-heading">
              <div>
                <h2>Shopping Cart 🛒</h2>
                <p>{cartCount} items in your cart</p>
              </div>
              <button
                className="continue-button"
                onClick={() => setShowCart(false)}
              >
                ← Continue Shopping
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">🛒</div>
                <h3>Your cart is empty!</h3>
                <p>Add some products to your shopping cart.</p>
                <button onClick={() => setShowCart(false)}>
                  Explore Products
                </button>
              </div>
            ) : (
              <div className="cart-layout">
                <div className="cart-items">
                  {cart.map(item => {
                    const product = item.product;
                    if (!product) return null;

                    return (
                      <div className="cart-item" key={product._id}>
                        <img
                          className="cart-image"
                          src={getImage(product)}
                          alt={product.name}
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = getFallbackImage(product);
                          }}
                        />

                        <div className="cart-details">
                          <h3>{product.name}</h3>
                          <p className="cart-price">₹{product.price} each</p>

                          <div className="quantity-row">
                            <div className="quantity-control">
                              <button
                                disabled={item.qty <= 1}
                                onClick={() => changeQuantity(product._id, item.qty - 1)}
                              >
                                −
                              </button>
                              <span>{item.qty}</span>
                              <button
                                disabled={item.qty >= product.stock}
                                onClick={() => changeQuantity(product._id, item.qty + 1)}
                              >
                                +
                              </button>
                            </div>

                            <button
                              className="remove-button"
                              onClick={() => removeItem(product._id)}
                            >
                              🗑️ Remove
                            </button>
                          </div>
                        </div>

                        <div className="item-subtotal">
                          ₹{product.price * item.qty}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Total Items</span>
                    <span>{cartCount}</span>
                  </div>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="summary-total">
                    <span>Total Amount</span>
                    <strong>₹{cartTotal}</strong>
                  </div>
                  <button className="checkout-button" onClick={checkout}>
                    Proceed to Checkout →
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <>
            <h2 className="section-title">Our Products</h2>

            {/* Add Product Button */}
            <button
              className="add-button"
              onClick={openAddForm}
              style={{ marginBottom: "20px" }}
            >
              + Add Product
            </button>

            {/* Add / Edit Product Form */}
            {showForm && (
              <form
                onSubmit={saveProduct}
                className="product-form"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  padding: "20px",
                  marginBottom: "25px",
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  background: "#fff"
                }}
              >
                <h3>
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>

                <input
                  type="text"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                />

                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.filter(c => c !== "All").map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Price"
                  min="0"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  required
                />

                <input
                  type="number"
                  placeholder="Stock"
                  min="0"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                  required
                />

                <input
                  type="text"
                  placeholder="Image URL (optional)"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                />

                <button type="submit" className="add-button">
                  {editingProduct ? "Update Product" : "Save Product"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingProduct(null);
                  }}
                >
                  Cancel
                </button>
              </form>
            )}

            <input
              className="search-input"
              type="text"
              placeholder="🔍 Search for products..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <div className="categories">
              {categories.map(item => (
                <button
                  key={item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <div className="product-card" key={product._id}>
                    <img
                      className="product-image"
                      src={getImage(product)}
                      alt={product.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = getFallbackImage(product);
                      }}
                    />

                    <div className="product-info">
                      <span className="product-category">
                        {product.category}
                      </span>
                      <h3>{product.name}</h3>
                      <h2>₹{product.price}</h2>

                      <p className={
                        product.stock === 0
                          ? "out-stock"
                          : product.stock <= 5
                          ? "low-stock"
                          : "stock"
                      }>
                        {product.stock === 0
                          ? "Out of stock"
                          : product.stock <= 5
                          ? `Only ${product.stock} left`
                          : `Stock: ${product.stock}`}
                      </p>

                      <button
                        className="add-button"
                        disabled={product.stock === 0}
                        onClick={() => addToCart(product)}
                      >
                        {product.stock === 0 ? "Out of Stock" : "🛒 Add to Cart"}
                      </button>

                      {/* Edit and Delete Buttons */}
                      <div style={{
                        display: "flex",
                        gap: "8px",
                        marginTop: "10px"
                      }}>
                        <button
                          onClick={() => openEditForm(product)}
                          style={{ flex: 1 }}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(product)}
                          style={{ flex: 1 }}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-products">No products found.</p>
              )}
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 MiniMart. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;