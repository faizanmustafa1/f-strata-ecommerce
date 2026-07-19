/* ==========================================================================
   AUTH MODULE
   Client-side only demo auth. Users are stored in localStorage; passwords
   are obscured (not cryptographically hashed) since there is no backend.
   This is sufficient for a front-end learning project — swap in a real
   API + hashed passwords server-side before ever shipping this.
   ========================================================================== */

const Auth = {
  USERS_KEY: "strata_users_v1",
  SESSION_KEY: "strata_session_v1",

  _users() {
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY)) || [];
    } catch (e) {
      return [];
    }
  },

  _saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  register({ name, email, password }) {
    const users = this._users();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with that email already exists." };
    }
    users.push({ name, email, password: btoa(password) });
    this._saveUsers(users);
    this.login({ email, password });
    return { ok: true };
  },

  login({ email, password }) {
    const users = this._users();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== btoa(password)) {
      return { ok: false, error: "Incorrect email or password." };
    }
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
    return { ok: true };
  },

  logout() {
    sessionStorage.removeItem(this.SESSION_KEY);
    window.location.href = "index.html";
  },

  currentUser() {
    try {
      return JSON.parse(sessionStorage.getItem(this.SESSION_KEY));
    } catch (e) {
      return null;
    }
  },

  requireLogin(redirectTo) {
    if (!this.currentUser()) {
      window.location.href = `login.html?next=${encodeURIComponent(redirectTo || window.location.pathname)}`;
      return false;
    }
    return true;
  },

  renderAccountLink() {
    const el = document.querySelector("[data-account-slot]");
    if (!el) return;
    const user = this.currentUser();
    if (user) {
      el.innerHTML = `
        <div class="account-menu">
          <button class="icon-btn" data-account-toggle aria-haspopup="true" aria-expanded="false" aria-label="Account menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.6-3.6 4.6-5.4 7.5-5.4s5.9 1.8 7.5 5.4"/></svg>
            <span class="account-name">${user.name.split(" ")[0]}</span>
          </button>
          <div class="account-dropdown" data-account-dropdown>
            <p class="account-dropdown__email">${user.email}</p>
            <a href="orders.html">Order history</a>
            <button data-logout>Sign out</button>
          </div>
        </div>`;
      const toggle = el.querySelector("[data-account-toggle]");
      const dropdown = el.querySelector("[data-account-dropdown]");
      toggle.addEventListener("click", () => {
        const open = dropdown.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", (e) => {
        if (!el.contains(e.target)) dropdown.classList.remove("is-open");
      });
      el.querySelector("[data-logout]").addEventListener("click", () => this.logout());
    } else {
      el.innerHTML = `<a class="icon-btn" href="login.html" aria-label="Sign in">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.6-3.6 4.6-5.4 7.5-5.4s5.9 1.8 7.5 5.4"/></svg>
      </a>`;
    }
  }
};

document.addEventListener("DOMContentLoaded", () => Auth.renderAccountLink());
