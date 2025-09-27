import React, { useState, useEffect } from 'react';
import { Route, Routes, useNavigate, Link } from 'react-router-dom';
import './App.css';
import './login.css';
import axios from 'axios';

// ================= API SETUP =================
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  headers: { 'Content-Type': 'application/json' },
});

// ================= LOGIN PAGE =================
function Loginpage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Simple hardcoded credentials
  const validCredentials = {
    username: 'admin',
    password: '123456',
  };

  const handlelogin = (e) => {
    e.preventDefault();

    // Basic authentication check
    if (username === validCredentials.username && password === validCredentials.password) {
      setError('');
      navigate('/home');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div id="login">
      <h2>Login</h2>
      <form onSubmit={handlelogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
      </form>
    </div>
  );
}
// ================= HOMEPAGE =================
function Homepage({ cartItems, setCartItems }) {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
  });

  // Fetch products
  const getProducts = async () => {
    try {
      const res = await api.get('products/');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
    alert(`${product.name} added to cart!`);
  };

  // Create new product
  const createProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('products/', newProduct);
      alert('Product added successfully!');
      setNewProduct({ name: '', description: '', price: '' });
      getProducts();
    } catch (err) {
      console.error('Error adding product:', err);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await api.delete(`products/${id}/`);
      alert('Product deleted!');
      getProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">Products</h2>

      <Link to="/cart" className="btn btn-warning mb-3">
        Go to Cart ({cartItems.length})
      </Link>

      {/* ADD PRODUCT FORM */}
      <form onSubmit={createProduct} className="mb-4">
        <h4>Add Product</h4>
        <input
          type="text"
          placeholder="Name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({ ...newProduct, description: e.target.value })
          }
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
          required
        />
        <button type="submit" className="btn btn-success">
          Add
        </button>
      </form>

      {/* PRODUCT LIST */}
      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-6" key={product.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">{product.description}</p>
                  <p className="fw-bold">
                    ${parseFloat(product.price).toFixed(2)}
                  </p>
                  <button
                    className="btn btn-primary w-100 mb-2"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn btn-danger w-100"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete Product
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ================= CART PAGE =================
function CartPage({ cartItems, setCartItems }) {
  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price),
    0
  );

  return (
    <div className="container my-5">
      <h2>Cart Items</h2>
      <p>Total Items: {cartItems.length}</p>
      <p>Total Price: ${totalPrice.toFixed(2)}</p>

      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <div className="row g-4">
          {cartItems.map((item, index) => (
            <div className="col-md-6" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">{item.description}</p>
                  <p className="fw-bold">${parseFloat(item.price).toFixed(2)}</p>
                  <button
                    className="btn btn-danger w-100"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove from Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/home" className="btn btn-primary mt-3">
        Back to Products
      </Link>
    </div>
  );
}

// ================= ROUTES =================
function Appli() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Loginpage />} />
      <Route
        path="/home"
        element={<Homepage cartItems={cartItems} setCartItems={setCartItems} />}
      />
      <Route
        path="/cart"
        element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />}
      />
    </Routes>
  );
}

function Website() {
  return <Appli />;
}

export default Homepage;
export { Website };
