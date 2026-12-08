/**
 * ============================================================================
 * CART STORE & WHATSAPP UTILITIES
 * ============================================================================
 * Persists shopping bag items in localStorage and builds pre-filled WhatsApp
 * order links using settings from js/config.js.
 */

window.SoftlyStore = (function () {
  function getConfig() {
    return window.SITE_CONFIG || {};
  }

  function getStorageKey() {
    return getConfig().cartStorageKey || "softly_demo_cart_v1";
  }

  function formatPrice(amount) {
    const symbol = getConfig().currencySymbol || "₹";
    const num = Number(amount) || 0;
    return `${symbol}${num.toLocaleString("en-IN")}`;
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(getStorageKey());
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.warn("Unable to read cart from localStorage:", err);
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(cart));
    } catch (err) {
      console.warn("Unable to save cart to localStorage:", err);
    }
    window.dispatchEvent(new CustomEvent("softly:cart-updated", { detail: { cart } }));
  }

  // True when the product is marked soldOut: true in js/products.js
  function isSoldOut(productId) {
    const list = window.PRODUCTS || [];
    const match = list.find((p) => p.id === productId);
    return !!(match && match.soldOut);
  }

  // Cart lines that can actually be ordered (sold-out lines are skipped)
  function getAvailableCart() {
    return getCart().filter((item) => !isSoldOut(item.id));
  }

  function addToCart(item) {
    if (isSoldOut(item.id)) {
      return getCart();
    }
    const cart = getCart();
    const qtyToAdd = Math.max(1, parseInt(item.quantity, 10) || 1);
    const existingIndex = cart.findIndex(
      (entry) =>
        entry.id === item.id &&
        entry.size === item.size &&
        entry.color === item.color
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += qtyToAdd;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: Number(item.price) || 0,
        size: item.size || "One Size",
        color: item.color || "Default",
        image: item.image || "",
        quantity: qtyToAdd
      });
    }

    saveCart(cart);
    return cart;
  }

  function updateQuantity(index, nextQty) {
    const cart = getCart();
    if (!cart[index]) return cart;

    const parsed = parseInt(nextQty, 10);
    if (isNaN(parsed) || parsed <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = parsed;
    }

    saveCart(cart);
    return cart;
  }

  function removeItem(index) {
    const cart = getCart();
    if (cart[index]) {
      cart.splice(index, 1);
      saveCart(cart);
    }
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getAvailableCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  }

  function getCartSubtotal() {
    return getAvailableCart().reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
      0
    );
  }

  function buildWhatsAppLink(message) {
    const rawNumber = String(getConfig().whatsappNumber || "").replace(/[^\d]/g, "");
    const text = encodeURIComponent(message || getConfig().whatsappGreeting || "Hello!");
    return `https://wa.me/${rawNumber}?text=${text}`;
  }

  function buildSingleProductWhatsAppMessage(product, size, color, quantity) {
    const brand = getConfig().brandName || "Softly";
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const total = (Number(product.price) || 0) * qty;

    return [
      `Hi ${brand}! I'd like to order:`,
      `• Item: ${product.name}`,
      `• Size: ${size}`,
      `• Color: ${color}`,
      `• Qty: ${qty}`,
      `• Total: ${formatPrice(total)}`,
      ``,
      `Please let me know availability and delivery details.`
    ].join("\n");
  }

  function buildCartWhatsAppMessage() {
    const brand = getConfig().brandName || "Softly";
    const cart = getAvailableCart();
    if (!cart.length) {
      return getConfig().whatsappGreeting || `Hi ${brand}!`;
    }

    const lines = [`Hi ${brand}! I'd like to place an order:`, ``];
    cart.forEach((item, idx) => {
      const lineTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
      lines.push(
        `${idx + 1}. ${item.name} (${item.size}, ${item.color}) × ${item.quantity} = ${formatPrice(lineTotal)}`
      );
    });

    lines.push(``, `Subtotal: ${formatPrice(getCartSubtotal())}`, ``, `Please confirm my order!`);
    return lines.join("\n");
  }

  return {
    formatPrice,
    isSoldOut,
    getAvailableCart,
    getCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    getCartCount,
    getCartSubtotal,
    buildWhatsAppLink,
    buildSingleProductWhatsAppMessage,
    buildCartWhatsAppMessage
  };
})();