const API = 'http://localhost:5000/api';

// Save token after login
function saveToken(token) {
  localStorage.setItem('token', token);
}

// Get token
function getToken() {
  return localStorage.getItem('token');
}

// Save user info
function saveUser(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

// Get user info
function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// Logout
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('cart');
  window.location.href = 'login.html';
}

// Check if logged in — redirect to login if not
function requireAuth() {
  if (!getToken()) {
    window.location.href = 'login.html';
  }
}

// Cart helpers
function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item._id === product._id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}