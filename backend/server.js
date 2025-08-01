const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const port = 3000;
const JWT_SECRET = 'your-secret-key'; // Use .env in production

app.use(express.json());
app.use(cors());

// 📦 Sample Products
let products = [
  { id: 1, title: "T-shirt", description: "Comfortable cotton T-shirt", price: 19.99, quantity: 100, image: "https://via.placeholder.com/150" },
  { id: 2, title: "Laptop", description: "Powerful laptop for work", price: 999.99, quantity: 20, image: "https://via.placeholder.com/150" },
  { id: 3, title: "Shoes", description: "Running shoes", price: 49.99, quantity: 50, image: "https://via.placeholder.com/150" }
];

// 👥 Users
let users = [
  {
    id: 1,
    username: "admin",
    email: "admin@ecommerce.com",
    password: "admin123", // plain text for demo
    orders: []
  }
];

// 📦 Orders
let orders = [];

// 🔐 JWT Auth Middleware
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Forbidden" });
    req.user = user;
    next();
  });
};

// 🔑 Signup
app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "All fields required" });

  if (users.some(u => u.username === username || u.email === email))
    return res.status(409).json({ error: "Username or email already exists" });

  const newUser = {
    id: users.length + 1,
    username,
    email,
    password,
    orders: []
  };
  users.push(newUser);
  res.status(201).json({ message: "User registered", userId: newUser.id });
});

// 🔐 Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '12h' });
  res.json({ message: "Login successful", token });
});

// 📦 Get All Products
app.get('/products', (req, res) => {
  res.json(products); // Send all products
});

// 🔍 Search Products
app.get('/search', (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: "Query required" });

  const result = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );
  res.json(result);
});

// 📦 Get Product by ID
app.get('/products/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// ➕ Add New Product
app.post('/products', authenticateToken, (req, res) => {
  const { title, description, price, quantity, image } = req.body;
  if (!title || !description || !price || quantity === undefined)
    return res.status(400).json({ error: "Missing fields" });

  const newProduct = {
    id: products.length + 1,
    title,
    description,
    price: parseFloat(price),
    quantity: parseInt(quantity),
    image: image || ""
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// ✏️ Update Product
app.put('/products/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: "Not found" });

  const { title, description, price, quantity, image } = req.body;
  if (title) product.title = title;
  if (description) product.description = description;
  if (price !== undefined) product.price = parseFloat(price);
  if (quantity !== undefined) product.quantity = parseInt(quantity);
  if (image) product.image = image;

  res.json(product);
});

// ❌ Delete Product
app.delete('/products/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  const deleted = products.splice(index, 1)[0];
  res.json({ message: "Product deleted", product: deleted });
});

// 🛒 Purchase (Checkout)
app.post('/checkout', authenticateToken, (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: "Items array required" });

  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const purchased = [];
  let total = 0;

  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) return res.status(404).json({ error: `Product ${item.productId} not found` });
    if (product.quantity < item.quantity)
      return res.status(400).json({ error: `Not enough stock for ${product.title}` });

    product.quantity -= item.quantity;
    const subtotal = product.price * item.quantity;
    total += subtotal;

    purchased.push({
      productId: product.id,
      title: product.title,
      quantity: item.quantity,
      price: product.price,
      subtotal
    });
  }

  const order = {
    id: orders.length + 1,
    userId: user.id,
    items: purchased,
    totalAmount: total,
    date: new Date().toISOString()
  };

  orders.push(order);
  user.orders.push(order.id);

  res.status(201).json({ message: "Order placed", order });
});

//  Start Server
app.listen(port, () => {
  console.log(`Ecommerce API running at http://localhost:${port}`);
});
