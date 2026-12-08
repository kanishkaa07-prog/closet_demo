/**
 * ============================================================================
 * SHARED APP SHELL (THEME, NAVBAR, FOOTER, WHATSAPP FAB, SCROLL REVEAL)
 * ============================================================================
 * Runs on every page to apply js/config.js values uniformly.
 */

window.SoftlyApp = (function () {
  function applyThemeVariables() {
    const colors = (window.SITE_CONFIG && window.SITE_CONFIG.themeColors) || {};
    const root = document.documentElement;
    Object.entries(colors).forEach(([varName, value]) => {
      root.style.setProperty(varName, value);
    });
  }

  function getActivePage() {
    return document.body.getAttribute("data-page") || "home";
  }

  function renderNavbar() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const cfg = window.SITE_CONFIG;
    const active = getActivePage();

    const navLinks = [
      { id: "home", label: "Home", href: "index.html" },
      { id: "shop", label: "Shop", href: "shop.html" },
      { id: "about", label: "About", href: "about.html" },
      { id: "contact", label: "Contact", href: "contact.html" }
    ];

    header.innerHTML = `
      <nav class="navbar container" aria-label="Main Navigation">
        <a class="brand-link" href="index.html" aria-label="${cfg.brandName} Home">
          <img src="${cfg.logoPath}" alt="${cfg.logoAlt || cfg.brandName}" class="brand-logo" width="34" height="34" />
          <span class="brand-name">${cfg.brandName}</span>
        </a>

        <div class="nav-links" id="nav-links">
          ${navLinks
            .map(
              (link) => `
            <a href="${link.href}" class="nav-link ${active === link.id ? "is-active" : ""}">
              ${link.label}
            </a>`
            )
            .join("")}
        </div>

        <div class="nav-actions">
          <a href="cart.html" class="cart-btn ${active === "cart" ? "is-active" : ""}" aria-label="Shopping Bag">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span class="cart-badge" id="nav-cart-count">0</span>
          </a>

          <button
            type="button"
            class="menu-toggle"
            id="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div class="mobile-drawer" id="mobile-drawer" hidden>
        <div class="container mobile-drawer-inner">
          ${navLinks
            .map(
              (link) => `
            <a href="${link.href}" class="mobile-nav-link ${active === link.id ? "is-active" : ""}">
              ${link.label}
            </a>`
            )
            .join("")}
          <a href="cart.html" class="mobile-nav-link ${active === "cart" ? "is-active" : ""}">
            Bag (<span id="mobile-cart-count">0</span>)
          </a>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!isOpen));
        toggleBtn.classList.toggle("is-open", !isOpen);
        drawer.hidden = isOpen;
      });
    }

    updateCartBadges();
  }

  function updateCartBadges() {
    const count = window.SoftlyStore ? window.SoftlyStore.getCartCount() : 0;
    const navBadge = document.getElementById("nav-cart-count");
    const mobileBadge = document.getElementById("mobile-cart-count");
    if (navBadge) {
      navBadge.textContent = count;
      navBadge.classList.toggle("has-items", count > 0);
    }
    if (mobileBadge) {
      mobileBadge.textContent = count;
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const cfg = window.SITE_CONFIG;
    const waHref = window.SoftlyStore.buildWhatsAppLink(cfg.whatsappGreeting);

    footer.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="brand-link" href="index.html">
            <img src="${cfg.logoPath}" alt="${cfg.logoAlt || cfg.brandName}" class="brand-logo" width="32" height="32" loading="lazy" />
            <span class="brand-name">${cfg.brandName}</span>
          </a>
          <p class="footer-tagline">${cfg.tagline}</p>
          <a href="${cfg.instagramUrl}" target="_blank" rel="noopener noreferrer" class="footer-social-pill">
            Instagram • ${cfg.instagramHandle}
          </a>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Explore</h3>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="shop.html">Shop All</a></li>
            <li><a href="shop.html?category=Women">Women</a></li>
            <li><a href="shop.html?category=Men">Men</a></li>
            <li><a href="shop.html?category=Kids">Kids</a></li>
            <li><a href="shop.html?category=Accessories">Accessories</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Boutique</h3>
          <ul class="footer-links">
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact & Visit</a></li>
            <li><a href="cart.html">Your Bag</a></li>
            <li><a href="${waHref}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Visit & Contact</h3>
          <ul class="footer-contact">
            <li>${cfg.address}</li>
            <li><a href="tel:${cfg.phone.replace(/\s+/g, "")}">${cfg.phone}</a></li>
            <li><a href="mailto:${cfg.email}">${cfg.email}</a></li>
            <li class="footer-hours">${cfg.storeHours}</li>
          </ul>
        </div>
      </div>

      <div class="container footer-bottom">
        <p>&copy; ${cfg.year} ${cfg.brandName}.Demo store.</p>
      </div>
    `;
  }

  function renderWhatsAppFab() {
    if (document.getElementById("whatsapp-fab")) return;
    const cfg = window.SITE_CONFIG;
    const href = window.SoftlyStore.buildWhatsAppLink(cfg.whatsappGreeting);

    const fab = document.createElement("a");
    fab.id = "whatsapp-fab";
    fab.className = "whatsapp-fab";
    fab.href = href;
    fab.target = "_blank";
    fab.rel = "noopener noreferrer";
    fab.setAttribute("aria-label", `Chat with ${cfg.brandName} on WhatsApp`);
    fab.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.4-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38Z"/>
      </svg>
      <span class="whatsapp-fab-label">Chat on WhatsApp</span>
    `;
    document.body.appendChild(fab);
  }

  function applyDocumentTitleAndBrandText() {
    const cfg = window.SITE_CONFIG;
    const pageTitleSuffix = document.body.getAttribute("data-title");
    if (pageTitleSuffix) {
      document.title = `${pageTitleSuffix} — ${cfg.brandName}`;
    } else {
      document.title = `${cfg.brandName} — ${cfg.tagline}`;
    }

    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = cfg.brandName;
    });
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function showToast(message) {
    let toast = document.getElementById("softly-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "softly-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function escapeHtmlAttr(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function handleImageError(img) {
    if (!img) return;
    img.onerror = null;
    const fallback = img.getAttribute("data-fallback");
    if (fallback && img.getAttribute("src") !== fallback) {
      img.src = fallback;
    }
  }

  function buildImageFallbackAttrs(fallbackSrc) {
    if (!fallbackSrc) return "";
    return `data-fallback="${escapeHtmlAttr(fallbackSrc)}" onerror="this.onerror=null;if(window.SoftlyApp)window.SoftlyApp.handleImageError(this);"`;
  }

  function renderProductCard(product) {
    const formattedPrice = window.SoftlyStore.formatPrice(product.price);
    const isSoldOut = !!product.soldOut;
    const badgeHtml = isSoldOut
      ? `<span class="product-badge badge-sold-out">Sold out</span>`
      : product.badge
      ? `<span class="product-badge">${product.badge}</span>`
      : "";
    const primaryImg = product.image || product.fallbackImage || "";
    const fallbackImg =
      product.fallbackImage && product.fallbackImage !== primaryImg
        ? product.fallbackImage
        : "";
    const fallbackAttrs = buildImageFallbackAttrs(fallbackImg);

    const swatchesHtml = (product.colors || [])
      .slice(0, 4)
      .map(
        (c) =>
          `<span class="mini-swatch" style="background-color: ${c.hex};" title="${c.name}"></span>`
      )
      .join("");

    return `
      <article class="product-card reveal${isSoldOut ? " is-sold-out" : ""}">
        <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card-media">
          ${badgeHtml}
          <img
            src="${escapeHtmlAttr(primaryImg)}"
            alt="${escapeHtmlAttr(product.name)}"
            loading="lazy"
            width="400"
            height="480"
            ${fallbackAttrs}
          />
        </a>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span class="product-category">${product.category}</span>
            <div class="mini-swatches" aria-label="Available colors">${swatchesHtml}</div>
          </div>
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          </h3>
          <div class="product-card-footer">
            <span class="product-price">${formattedPrice}</span>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn-link">
              View Piece &rarr;
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function init() {
    applyThemeVariables();
    applyDocumentTitleAndBrandText();
    renderNavbar();
    renderFooter();
    renderWhatsAppFab();

    window.addEventListener("softly:cart-updated", updateCartBadges);
  }

  return {
    init,
    setupScrollReveal,
    showToast,
    renderProductCard,
    handleImageError,
    buildImageFallbackAttrs
  };
})();