/* ==========================================================================
   SHARED UI BEHAVIOR
   Product card rendering, toast notifications, mobile nav, scroll reveals.
   Included on every page after products.js / cart.js / auth.js.
   ========================================================================== */

/* ---- Toasts -------------------------------------------------------------- */
function showToast(message, opts = {}) {
  let host = document.querySelector(".toast-host");
  if (!host) {
    host = document.createElement("div");
    host.className = "toast-host";
    document.body.appendChild(host);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${message}</span>${opts.action ? `<button class="toast__action">${opts.action}</button>` : ""}`;
  host.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("is-in"));

  if (opts.action && opts.onAction) {
    toast.querySelector(".toast__action").addEventListener("click", () => {
      opts.onAction();
      dismiss();
    });
  }
  const dismiss = () => {
    toast.classList.remove("is-in");
    setTimeout(() => toast.remove(), 250);
  };
  setTimeout(dismiss, opts.duration || 3200);
}

/* ---- Star rating markup ---------------------------------------------------- */
function starRow(rating) {
  const full = Math.round(rating * 2) / 2;
  let html = '<span class="stars" aria-hidden="true">';
  for (let i = 1; i <= 5; i++) {
    if (full >= i) html += "★";
    else if (full >= i - 0.5) html += "★";
    else html += "☆";
  }
  html += "</span>";
  return html;
}

/* ---- Product card --------------------------------------------------------- */
function productCard(p, index = 0) {
  const discount = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : null;
  return `
    <article class="product-card" style="--delay:${(index % 8) * 40}ms">
      <a href="product.html?id=${p.id}" class="product-card__media">
        ${p.badge ? `<span class="chip chip--${p.badge.toLowerCase().replace(/\s+/g, "-")}">${p.badge}</span>` : ""}
        ${discount ? `<span class="chip chip--sale">-${discount}%</span>` : ""}
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src=IMAGE_FALLBACK;">
        <img class="product-card__media-alt" src="${p.images[1] || p.images[0]}" alt="" loading="lazy" onerror="this.onerror=null;this.src=IMAGE_FALLBACK;">
        <button class="quick-add" data-quick-add="${p.id}" aria-label="Quick add ${p.name} to cart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4.5 2H2"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
          Quick add
        </button>
      </a>
      <div class="product-card__body">
        <p class="product-card__category">${p.category}</p>
        <h3 class="product-card__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-card__rating">${starRow(p.rating)} <span>${p.rating} (${p.reviews})</span></div>
        <div class="product-card__price">
          <span class="price">${formatPrice(p.price)}</span>
          ${p.compareAt ? `<span class="price price--compare">${formatPrice(p.compareAt)}</span>` : ""}
        </div>
      </div>
    </article>`;
}

function renderProductGrid(container, products) {
  if (!container) return;
  if (!products.length) {
    container.innerHTML = `<div class="empty-state"><p>No products match those filters.</p></div>`;
    return;
  }
  container.innerHTML = products.map((p, i) => productCard(p, i)).join("");
  container.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const product = getProductById(btn.dataset.quickAdd);
      const size = product.sizes ? product.sizes[Math.floor(product.sizes.length / 2)] : null;
      Cart.add(product.id, size, 1);
      showToast(`Added <strong>${product.name}</strong> to your bag`, {
        action: "View bag",
        onAction: () => (window.location.href = "cart.html")
      });
      btn.closest(".product-card").animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.015)" }, { transform: "scale(1)" }],
        { duration: 260, easing: "ease-out" }
      );
    });
  });
}

/* ---- Mobile nav ------------------------------------------------------------ */
function initNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    document.body.classList.toggle("nav-open", open);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    })
  );
}

/* ---- Header shrink on scroll ----------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let last = 0;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      last = y;
    },
    { passive: true }
  );
}

/* ---- Scroll reveal ---------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || !items.length) {
    items.forEach((i) => i.classList.add("is-revealed"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => io.observe(i));
}

/* ---- Newsletter form (demo only) --------------------------------------------- */
function initNewsletter() {
  const form = document.querySelector("[data-newsletter]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("You're on the list. Watch your inbox for Drop 10.");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initHeaderScroll();
  initReveal();
  initNewsletter();
});
