// ✅ Get cart from localStorage
const getCart = () => {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
};

// ✅ Get total quantity in cart
const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
};

// ✅ Save cart to localStorage
const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// ✅ Add product to cart (Fixed)
const addToCart = (product) => {
  let cart = getCart();
  let firmId = localStorage.getItem("firmId");

  // ✅ First-time add → store restaurant ID
  if (!firmId) {
    localStorage.setItem("firmId", product.firm);
    firmId = product.firm;
  }

  // ✅ Normalize firm ID before comparing
  const existingFirmId = String(cart[0]?.firmId || "");
  const newFirmId = String(product.firm || "");

  // ✅ If adding from another vendor → clear cart
  if (cart.length > 0 && existingFirmId !== newFirmId) {
    cart = [];
    localStorage.setItem("firmId", newFirmId);
  }

  // ✅ Add or update item
  const existing = cart.find((item) => item._id === product._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, firmId: newFirmId, quantity: 1 });
  }

  saveCart(cart);
  window.dispatchEvent(new Event("cart-updated"));
};





// ✅ Remove item from cart
const removeFromCart = (id) => {
  let cart = getCart();
  cart = cart.filter((item) => item._id !== id);
  saveCart(cart);

  window.dispatchEvent(new Event("cart-updated"));
};

// ✅ Update quantity
const updateQty = (id, qty) => {
  let cart = getCart();
  cart = cart.map((item) =>
    item._id === id ? { ...item, quantity: qty } : item
  );
  saveCart(cart);

  window.dispatchEvent(new Event("cart-updated"));
};

// ✅ Clear cart
const clearCart = () => {
  localStorage.removeItem("cart");
  window.dispatchEvent(new Event("cart-updated"));
};

// ✅ Export all utilities
export {
  getCart,
  getCartCount,
  saveCart,
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
};
