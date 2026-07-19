/* ==========================================================================
   CART MODULE
   Cart state lives in localStorage as: [{ id, size, qty }]
   Every page includes this file, so adding to cart on product.html is
   instantly reflected in the header badge on every other page.
   ========================================================================== */

const Cart = {
  KEY: "strata_cart_v1",

  read() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  write(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  add(id, size, qty = 1) {
    const items = this.read();
    const existing = items.find((i) => i.id === id && i.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id, size: size || null, qty });
    }
    this.write(items);
  },

  updateQty(id, size, qty) {
    let items = this.read();
    if (qty <= 0) {
      items = items.filter((i) => !(i.id === id && i.size === size));
    } else {
      const item = items.find((i) => i.id === id && i.size === size);
      if (item) item.qty = qty;
    }
    this.write(items);
  },

  remove(id, size) {
    const items = this.read().filter((i) => !(i.id === id && i.size === size));
    this.write(items);
  },

  clear() {
    this.write([]);
  },

  count() {
    return this.read().reduce((sum, i) => sum + i.qty, 0);
  },

  lines() {
    return this.read()
      .map((i) => {
        const product = getProductById(i.id);
        if (!product) return null;
        return { ...i, product };
      })
      .filter(Boolean);
  },

  subtotal() {
    return this.lines().reduce((sum, l) => sum + l.product.price * l.qty, 0);
  },

  updateBadge() {
    const badges = document.querySelectorAll("[data-cart-count]");
    const n = this.count();
    badges.forEach((b) => {
      b.textContent = n;
      b.classList.toggle("is-visible", n > 0);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => Cart.updateBadge());
