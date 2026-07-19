/* ==========================================================================
   PRODUCT DETAIL PAGE
   Reads ?id= from the URL, renders the full PDP, and wires up gallery
   thumbnails, size/color selection, quantity stepper and add-to-cart.
   ========================================================================== */

(function () {
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id")) || PRODUCTS[0];
  let selectedSize = product.sizes ? product.sizes[0] : null;
  let selectedColorIndex = 0;
  let qty = 1;

  document.title = `${product.name} — Strata`;
  document.getElementById("doc-title").textContent = `${product.name} — Strata`;

  document.getElementById("breadcrumb").innerHTML = `
    <a href="index.html">Home</a> <span>/</span>
    <a href="shop.html?category=${product.category}">${product.category}</a> <span>/</span>
    <span>${product.name}</span>`;

  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : null;

  document.getElementById("pdp-root").innerHTML = `
    <div class="pdp-gallery" data-reveal>
      <div class="pdp-gallery__main">
        <img id="main-image" src="${product.images[0]}" alt="${product.name}" onerror="this.onerror=null;this.src=IMAGE_FALLBACK;">
      </div>
      <div class="pdp-gallery__thumbs" id="thumbs">
        ${product.images
          .map(
            (img, i) => `
          <button class="${i === 0 ? "is-active" : ""}" data-thumb="${i}" aria-label="View image ${i + 1}">
            <img src="${img}" alt="" onerror="this.onerror=null;this.src=IMAGE_FALLBACK;">
          </button>`
          )
          .join("")}
      </div>
    </div>

    <div class="pdp-info" data-reveal>
      <p class="pdp-info__category">${product.category}${product.badge ? ` · ${product.badge}` : ""}</p>
      <h1 class="pdp-info__name">${product.name}</h1>
      <div class="pdp-info__rating">${starRow(product.rating)} <span>${product.rating} · ${product.reviews} reviews</span></div>
      <div class="pdp-info__price">
        <span class="price">${formatPrice(product.price)}</span>
        ${product.compareAt ? `<span class="price price--compare">${formatPrice(product.compareAt)}</span><span class="chip chip--sale" style="position:static;">-${discount}%</span>` : ""}
      </div>
      <p class="pdp-info__desc">${product.description}</p>

      ${
        product.colors && product.colors.length
          ? `<div class="option-group">
              <div class="option-group__label">Color</div>
              <div class="swatches" id="swatches">
                ${product.colors
                  .map(
                    (c, i) => `<button class="swatch ${i === 0 ? "is-active" : ""}" style="background:${c}" data-color="${i}" aria-label="Color option ${i + 1}"></button>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      ${
        product.sizes
          ? `<div class="option-group">
              <div class="option-group__label">Size <span><a href="#" id="size-guide-link">Size guide</a></span></div>
              <div class="size-grid" id="size-grid">
                ${product.sizes.map((s) => `<button class="size-btn ${s === selectedSize ? "is-active" : ""}" data-size="${s}">${s}</button>`).join("")}
              </div>
            </div>`
          : ""
      }

      <div class="option-group">
        <div class="option-group__label">Quantity</div>
        <div class="qty-stepper">
          <button type="button" id="qty-minus" aria-label="Decrease quantity">−</button>
          <input type="text" id="qty-input" value="1" readonly>
          <button type="button" id="qty-plus" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <div class="pdp-actions">
        <button class="btn btn--accent btn--lg" id="add-to-cart-btn">Add to bag — ${formatPrice(product.price)}</button>
        <button class="btn btn--outline btn--lg" id="wishlist-btn" aria-label="Add to wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7.5-4.7-10-9.3C.5 8 2.3 4 6.2 4c2 0 3.6 1 5.8 3.4C14.2 5 15.8 4 17.8 4c3.9 0 5.7 4 4.2 7.7C19.5 16.3 12 21 12 21z"/></svg>
        </button>
      </div>

      <ul class="trust-mini">
        <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h13v9H3zM16 10h3l3 3v3h-6z"/><circle cx="7.5" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg> Free shipping on orders over $75</li>
        <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg> 30-day hassle-free returns</li>
        <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6z"/></svg> 2-year warranty included</li>
      </ul>

      <div class="accordion">
        <div class="accordion__item is-open">
          <button class="accordion__trigger" data-accordion-trigger>Product highlights <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button>
          <div class="accordion__panel" style="max-height:260px;">
            <div class="accordion__panel-inner"><ul>${product.highlights.map((h) => `<li>${h}</li>`).join("")}</ul></div>
          </div>
        </div>
        <div class="accordion__item">
          <button class="accordion__trigger" data-accordion-trigger>Shipping &amp; returns <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button>
          <div class="accordion__panel">
            <div class="accordion__panel-inner">Orders ship within 1-2 business days. Free standard shipping on orders over $75. Returns accepted within 30 days in original condition.</div>
          </div>
        </div>
      </div>
    </div>`;

  /* Gallery thumbs */
  const mainImage = document.getElementById("main-image");
  document.querySelectorAll("[data-thumb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mainImage.style.opacity = 0;
      setTimeout(() => {
        mainImage.src = product.images[btn.dataset.thumb];
        mainImage.style.opacity = 1;
      }, 120);
      document.querySelectorAll("[data-thumb]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });
  mainImage.style.transition = "opacity 0.15s ease";

  /* Color swatches */
  const swatchWrap = document.getElementById("swatches");
  if (swatchWrap) {
    swatchWrap.querySelectorAll("[data-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        swatchWrap.querySelectorAll("[data-color]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        selectedColorIndex = Number(btn.dataset.color);
      });
    });
  }

  /* Size selection */
  const sizeGrid = document.getElementById("size-grid");
  if (sizeGrid) {
    sizeGrid.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeGrid.querySelectorAll("[data-size]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        selectedSize = btn.dataset.size;
      });
    });
  }

  /* Quantity stepper */
  const qtyInput = document.getElementById("qty-input");
  document.getElementById("qty-minus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyInput.value = qty;
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    qty = Math.min(10, qty + 1);
    qtyInput.value = qty;
  });

  /* Add to cart */
  document.getElementById("add-to-cart-btn").addEventListener("click", () => {
    if (product.sizes && !selectedSize) {
      showToast("Please select a size first.");
      return;
    }
    Cart.add(product.id, selectedSize, qty);
    showToast(`Added <strong>${qty} × ${product.name}</strong> to your bag`, {
      action: "View bag",
      onAction: () => (window.location.href = "cart.html")
    });
  });

  /* Wishlist (visual only, demo) */
  document.getElementById("wishlist-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const active = btn.classList.toggle("is-active");
    btn.style.background = active ? "#b03a2e" : "";
    btn.style.color = active ? "#fff" : "";
    btn.style.borderColor = active ? "#b03a2e" : "";
    showToast(active ? "Saved to wishlist" : "Removed from wishlist");
  });

  /* Accordion */
  document.querySelectorAll("[data-accordion-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion__item");
      const panel = item.querySelector(".accordion__panel");
      const opening = !item.classList.contains("is-open");
      item.classList.toggle("is-open", opening);
      panel.style.maxHeight = opening ? panel.scrollHeight + "px" : "0px";
    });
  });

  /* Related products */
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderProductGrid(document.getElementById("related-grid"), related.length ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4));
})();
