/* ==========================================================================
   CHECKOUT / ORDER PROCESSING
   Renders the shipping + payment form and the order summary sidebar,
   validates input, "processes" the order (simulated), then stores the
   order in localStorage and redirects to the confirmation page.
   ========================================================================== */

(function () {
  const lines = Cart.lines();
  const body = document.getElementById("checkout-body");

  if (!lines.length) {
    body.innerHTML = `
      <div class="empty-cart" data-reveal>
        <h2>Your bag is empty</h2>
        <p>Add something to your bag before checking out.</p>
        <a href="shop.html" class="btn btn--accent btn--lg">Start shopping</a>
      </div>`;
    initReveal();
    return;
  }

  const subtotal = Cart.subtotal();
  const shipping = subtotal >= 75 ? 0 : 8.5;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;
  const user = typeof Auth !== "undefined" ? Auth.currentUser() : null;

  body.innerHTML = `
    <div class="checkout-layout">
      <form id="checkout-form" novalidate data-reveal>
        <div class="form-alert" id="form-alert">Please fix the highlighted fields below.</div>

        <div class="form-section">
          <h2>Contact</h2>
          <div class="field" id="field-email">
            <label for="email">Email address</label>
            <input type="email" id="email" value="${user ? user.email : ""}" placeholder="you@email.com" required>
            <p class="field-error">Enter a valid email address.</p>
          </div>
        </div>

        <div class="form-section">
          <h2>Shipping address</h2>
          <div class="field-row">
            <div class="field" id="field-first">
              <label for="first-name">First name</label>
              <input type="text" id="first-name" value="${user ? user.name.split(" ")[0] : ""}" required>
              <p class="field-error">First name is required.</p>
            </div>
            <div class="field" id="field-last">
              <label for="last-name">Last name</label>
              <input type="text" id="last-name" value="${user ? (user.name.split(" ")[1] || "") : ""}" required>
              <p class="field-error">Last name is required.</p>
            </div>
          </div>
          <div class="field" id="field-address">
            <label for="address">Street address</label>
            <input type="text" id="address" placeholder="123 Market Street" required>
            <p class="field-error">Street address is required.</p>
          </div>
          <div class="field-row">
            <div class="field" id="field-city">
              <label for="city">City</label>
              <input type="text" id="city" required>
              <p class="field-error">City is required.</p>
            </div>
            <div class="field" id="field-zip">
              <label for="zip">ZIP / postal code</label>
              <input type="text" id="zip" required>
              <p class="field-error">Enter a valid postal code.</p>
            </div>
          </div>
          <div class="field" id="field-country">
            <label for="country">Country</label>
            <select id="country" required>
              <option value="">Select country</option>
              <option>United States</option>
              <option>Pakistan</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Germany</option>
            </select>
            <p class="field-error">Please select a country.</p>
          </div>
        </div>

        <div class="form-section">
          <h2>Payment</h2>
          <div class="payment-tabs">
            <div class="payment-tab is-active" data-payment="card">Credit / Debit card</div>
            <div class="payment-tab" data-payment="cod">Cash on delivery</div>
          </div>
          <div id="card-fields">
            <div class="field" id="field-card">
              <label for="card-number">Card number</label>
              <input type="text" id="card-number" placeholder="1234 1234 1234 1234" maxlength="19" required>
              <p class="field-error">Enter a valid 16-digit card number.</p>
            </div>
            <div class="field-row">
              <div class="field" id="field-expiry">
                <label for="expiry">Expiry date</label>
                <input type="text" id="expiry" placeholder="MM/YY" maxlength="5" required>
                <p class="field-error">Enter a valid expiry date (MM/YY).</p>
              </div>
              <div class="field" id="field-cvc">
                <label for="cvc">CVC</label>
                <input type="text" id="cvc" placeholder="123" maxlength="4" required>
                <p class="field-error">Enter a valid 3-4 digit CVC.</p>
              </div>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--muted);" id="cod-note" hidden>Pay in cash when your order arrives. A small COD fee may apply in some regions.</p>
        </div>

        <button type="submit" class="btn btn--accent btn--lg btn--block" id="place-order-btn">Place order — ${formatPrice(total)}</button>
      </form>

      <aside class="summary-card" data-reveal>
        <h3>Order summary</h3>
        <div style="max-height:280px;overflow-y:auto;margin-bottom:8px;">
          ${lines
            .map(
              (l) => `
            <div class="mini-cart-item">
              <img src="${l.product.images[0]}" alt="${l.product.name}" onerror="this.onerror=null;this.src=IMAGE_FALLBACK;">
              <div>
                <p class="mini-cart-item__name">${l.product.name}</p>
                <p class="mini-cart-item__meta">${l.size ? `Size ${l.size} · ` : ""}Qty ${l.qty}</p>
              </div>
              <p class="mini-cart-item__price">${formatPrice(l.product.price * l.qty)}</p>
            </div>`
            )
            .join("")}
        </div>
        <div class="summary-row"><span>Subtotal</span><strong>${formatPrice(subtotal)}</strong></div>
        <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 ? "Free" : formatPrice(shipping)}</strong></div>
        <div class="summary-row"><span>Estimated tax</span><strong>${formatPrice(tax)}</strong></div>
        <div class="summary-row summary-row--total"><span>Total</span><span>${formatPrice(total)}</span></div>
      </aside>
    </div>`;

  initReveal();

  /* Payment tab switching */
  const paymentTabs = document.querySelectorAll("[data-payment]");
  const cardFields = document.getElementById("card-fields");
  const codNote = document.getElementById("cod-note");
  paymentTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      paymentTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      const isCard = tab.dataset.payment === "card";
      cardFields.style.display = isCard ? "" : "none";
      codNote.hidden = isCard;
      cardFields.querySelectorAll("input").forEach((i) => (i.required = isCard));
    });
  });

  /* Card number auto-formatting */
  const cardInput = document.getElementById("card-number");
  cardInput.addEventListener("input", () => {
    cardInput.value = cardInput.value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  });
  const expiryInput = document.getElementById("expiry");
  expiryInput.addEventListener("input", () => {
    let v = expiryInput.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
    expiryInput.value = v;
  });

  /* Validation + submit */
  const form = document.getElementById("checkout-form");
  const alertBox = document.getElementById("form-alert");

  function validators() {
    const isCard = document.querySelector('[data-payment="card"]').classList.contains("is-active");
    const rules = [
      { id: "email", field: "field-email", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: "first-name", field: "field-first", test: (v) => v.trim().length > 0 },
      { id: "last-name", field: "field-last", test: (v) => v.trim().length > 0 },
      { id: "address", field: "field-address", test: (v) => v.trim().length > 3 },
      { id: "city", field: "field-city", test: (v) => v.trim().length > 0 },
      { id: "zip", field: "field-zip", test: (v) => v.trim().length >= 3 },
      { id: "country", field: "field-country", test: (v) => v.trim().length > 0 }
    ];
    if (isCard) {
      rules.push(
        { id: "card-number", field: "field-card", test: (v) => v.replace(/\s/g, "").length === 16 },
        { id: "expiry", field: "field-expiry", test: (v) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v) },
        { id: "cvc", field: "field-cvc", test: (v) => /^\d{3,4}$/.test(v) }
      );
    }
    return rules;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const rules = validators();
    let allValid = true;
    rules.forEach(({ id, field, test }) => {
      const input = document.getElementById(id);
      const wrapper = document.getElementById(field);
      const valid = test(input.value);
      wrapper.classList.toggle("has-error", !valid);
      if (!valid) allValid = false;
    });

    if (!allValid) {
      alertBox.classList.add("is-visible");
      alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    alertBox.classList.remove("is-visible");

    const btn = document.getElementById("place-order-btn");
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Processing order…";

    /* Simulated order processing delay */
    setTimeout(() => {
      const orderId = "STR-" + Math.floor(100000 + Math.random() * 900000);
      const order = {
        id: orderId,
        date: new Date().toISOString(),
        email: document.getElementById("email").value,
        name: `${document.getElementById("first-name").value} ${document.getElementById("last-name").value}`,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        country: document.getElementById("country").value,
        items: lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty, price: l.product.price })),
        subtotal,
        shipping,
        tax,
        total
      };
      const orders = JSON.parse(localStorage.getItem("strata_orders_v1") || "[]");
      orders.unshift(order);
      localStorage.setItem("strata_orders_v1", JSON.stringify(orders));

      Cart.clear();
      window.location.href = `confirmation.html?order=${orderId}`;
    }, 1100);
  });
})();
