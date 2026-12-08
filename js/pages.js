/**
 * ============================================================================
 * PAGE-SPECIFIC CONTROLLERS (HOME, SHOP, PRODUCT, CART, ABOUT, CONTACT)
 * ============================================================================
 */

(function () {
  function initHomePage() {
    const cfg = window.SITE_CONFIG;
    const products = window.PRODUCTS || [];

    // Hero
    const heroEl = document.getElementById("hero-section");
    if (heroEl && cfg.hero) {
      heroEl.innerHTML = `
        <div class="container hero-grid">
          <div class="hero-copy reveal">
            <span class="eyebrow">${cfg.hero.eyebrow}</span>
            <h1>${cfg.hero.headline}</h1>
            <p class="hero-sub">${cfg.hero.subheadline}</p>
            <div class="hero-actions">
              <a href="${cfg.hero.ctaHref}" class="btn btn-primary">${cfg.hero.ctaLabel}</a>
              <a href="${cfg.hero.secondaryHref}" class="btn btn-secondary">${cfg.hero.secondaryLabel}</a>
            </div>
          </div>
          <div class="hero-visual reveal">
            <div class="hero-frame">
              <img src="${cfg.hero.image}" alt="${cfg.hero.imageAlt}" width="640" height="680" />
            </div>
          </div>
        </div>
      `;
    }

    // Categories
    const catGrid = document.getElementById("category-grid");
    if (catGrid && cfg.categories) {
      catGrid.innerHTML = cfg.categories
        .map(
          (cat) => `
          <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card reveal" style="--tile-tint: ${cat.tint};">
            <div class="category-card-img">
              <img src="${cat.image}" alt="${cat.label} clothing collection" loading="lazy" width="320" height="320" />
            </div>
            <div class="category-card-info">
              <h3>${cat.label}</h3>
              <p>${cat.subtitle}</p>
            </div>
          </a>
        `
        )
        .join("");
    }

    // New Arrivals (up to 4 items marked isNewArrival, fallback to first 4)
    const arrivalsGrid = document.getElementById("new-arrivals-grid");
    if (arrivalsGrid) {
      const arrivals = products.filter((p) => p.isNewArrival);
      const list = (arrivals.length ? arrivals : products).slice(0, 4);
      arrivalsGrid.innerHTML = list.map(window.SoftlyApp.renderProductCard).join("");
    }

    // Brand Story
    const storyEl = document.getElementById("brand-story");
    if (storyEl && cfg.story) {
      storyEl.innerHTML = `
        <div class="container story-grid">
          <div class="story-media reveal">
            <img src="${cfg.story.image}" alt="${cfg.story.imageAlt}" loading="lazy" width="560" height="520" />
          </div>
          <div class="story-copy reveal">
            <span class="eyebrow">${cfg.story.eyebrow}</span>
            <h2>${cfg.story.title}</h2>
            ${cfg.story.paragraphs.map((p) => `<p>${p}</p>`).join("")}
            <a href="about.html" class="btn btn-secondary">Read About ${cfg.brandName}</a>
          </div>
        </div>
      `;
    }

    // Customer Reviews
    const reviewsGrid = document.getElementById("reviews-grid");
    if (reviewsGrid && cfg.reviews) {
      reviewsGrid.innerHTML = cfg.reviews
        .map(
          (rev) => `
          <blockquote class="review-card reveal">
            <div class="review-stars" aria-label="${rev.rating} out of 5 stars">${"★".repeat(rev.rating)}</div>
            <p class="review-quote">“${rev.quote}”</p>
            <footer class="review-author">
              <strong>${rev.name}</strong>
              <span>${rev.city}</span>
            </footer>
          </blockquote>
        `
        )
        .join("");
    }

    // Instagram Strip
    const igGrid = document.getElementById("instagram-grid");
    const igHandleLink = document.getElementById("instagram-handle-link");
    if (igHandleLink) {
      igHandleLink.textContent = cfg.instagramHandle;
      igHandleLink.href = cfg.instagramUrl;
    }
    if (igGrid && cfg.instagramStrip) {
      igGrid.innerHTML = cfg.instagramStrip
        .map(
          (tile) => `
          <a href="${tile.href}" class="ig-tile reveal">
            <img src="${tile.image}" alt="${tile.caption}" loading="lazy" width="320" height="320" />
            <span class="ig-caption">${tile.caption}</span>
          </a>
        `
        )
        .join("");
    }
  }

  function initShopPage() {
    const cfg = window.SITE_CONFIG;
    const products = window.PRODUCTS || [];
    const grid = document.getElementById("shop-grid");
    const filterWrap = document.getElementById("category-filters");
    const sortSelect = document.getElementById("sort-select");
    const searchInput = document.getElementById("search-input");
    const resultsCount = document.getElementById("results-count");

    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "All";
    let sortMode = "featured";
    let searchQuery = "";

    const categories = ["All", ...(cfg.categories || []).map((c) => c.id)];

    function renderFilterPills() {
      if (!filterWrap) return;
      filterWrap.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-pill ${activeCategory === cat ? "is-active" : ""}"
            data-category="${cat}"
          >
            ${cat}
          </button>
        `
        )
        .join("");

      filterWrap.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-category");
          const nextUrl = new URL(window.location.href);
          if (activeCategory === "All") {
            nextUrl.searchParams.delete("category");
          } else {
            nextUrl.searchParams.set("category", activeCategory);
          }
          window.history.replaceState({}, "", nextUrl.toString());
          renderFilterPills();
          renderProducts();
        });
      });
    }

    function renderProducts() {
      let filtered = products.filter((item) => {
        const matchesCat =
          activeCategory === "All" ||
          item.category.toLowerCase() === activeCategory.toLowerCase();
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });

      if (sortMode === "price-asc") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (sortMode === "price-desc") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      }

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} ${
          filtered.length === 1 ? "piece" : "pieces"
        }`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No pieces match your filter</h3>
            <p>Try clearing your search or switching back to all categories.</p>
            <button type="button" class="btn btn-secondary" id="reset-filters-btn">Reset Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCategory = "All";
            searchQuery = "";
            sortMode = "featured";
            if (searchInput) searchInput.value = "";
            if (sortSelect) sortSelect.value = "featured";
            renderFilterPills();
            renderProducts();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(window.SoftlyApp.renderProductCard).join("");
      window.SoftlyApp.setupScrollReveal();
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortMode = e.target.value;
        renderProducts();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
      });
    }

    renderFilterPills();
    renderProducts();
  }

  function initProductPage() {
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const products = window.PRODUCTS || [];
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = products.find((p) => p.id === id) || products[0];

    if (!product) {
      container.innerHTML = `<div class="empty-state"><h2>Product not found</h2><a href="shop.html" class="btn btn-primary">Back to Shop</a></div>`;
      return;
    }

    document.title = `${product.name} — ${window.SITE_CONFIG.brandName}`;

    const gallery =
      product.gallery && product.gallery.length
        ? product.gallery
        : [product.image || product.fallbackImage].filter(Boolean);
    const fallbackImg = product.fallbackImage || "";
    const getFallbackAttrs = (src) =>
      fallbackImg && src !== fallbackImg
        ? window.SoftlyApp.buildImageFallbackAttrs(fallbackImg)
        : "";
    let selectedSize = (product.sizes && product.sizes[0]) || "One Size";
    let selectedColor =
      (product.colors && product.colors[0] && product.colors[0].name) || "Default";
    let quantity = 1;

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span>/</span>
        <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.category}</a>
        <span>/</span>
        <span>${product.name}</span>
      </nav>

      <div class="product-detail-grid">
        <div class="product-gallery">
          <div class="gallery-main">
            <img id="main-product-image" src="${gallery[0]}" alt="${product.name}" width="600" height="720" ${getFallbackAttrs(gallery[0])} />
          </div>
          ${
            gallery.length > 1
              ? `<div class="gallery-thumbs">
                  ${gallery
                    .map(
                      (img, i) => `
                    <button type="button" class="thumb-btn ${i === 0 ? "is-active" : ""}" data-src="${img}" aria-label="View image ${i + 1}">
                      <img src="${img}" alt="${product.name} view ${i + 1}" loading="lazy" width="100" height="120" ${getFallbackAttrs(img)} />
                    </button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="product-info">
          <span class="eyebrow">${product.category}</span>
          <h1>${product.name}</h1>
          <p class="detail-price">${window.SoftlyStore.formatPrice(product.price)}</p>
          ${product.soldOut ? `<p class="sold-out-note">This piece is currently sold out.</p>` : ""}
          <p class="detail-desc">${product.description}</p>

          <div class="variant-group">
            <div class="variant-label">
              <span>Color:</span>
              <strong id="selected-color-label">${selectedColor}</strong>
            </div>
            <div class="color-options" id="color-options">
              ${(product.colors || [])
                .map(
                  (c, idx) => `
                <button
                  type="button"
                  class="color-swatch ${idx === 0 ? "is-active" : ""}"
                  style="background-color: ${c.hex};"
                  data-color="${c.name}"
                  aria-label="Select color ${c.name}"
                  title="${c.name}"
                ></button>`
                )
                .join("")}
            </div>
          </div>

          <div class="variant-group">
            <div class="variant-label">
              <span>Size:</span>
              <strong id="selected-size-label">${selectedSize}</strong>
            </div>
            <div class="size-options" id="size-options">
              ${(product.sizes || [])
                .map(
                  (size, idx) => `
                <button
                  type="button"
                  class="size-pill ${idx === 0 ? "is-active" : ""}"
                  data-size="${size}"
                >${size}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="variant-group">
            <div class="variant-label"><span>Quantity</span></div>
            <div class="qty-control">
              <button type="button" class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
              <input type="number" id="qty-input" value="1" min="1" max="20" aria-label="Quantity" />
              <button type="button" class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div class="detail-actions">
            <button type="button" class="btn btn-primary" id="add-to-cart-btn">
              Add to Bag
            </button>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp"
              id="order-whatsapp-btn"
            >
              Order on WhatsApp
            </a>
          </div>

          <ul class="product-perks">
            <li>Gentle natural fabrics • Small-batch crafted</li>
            <li>Easy WhatsApp sizing advice & local dispatch</li>
          </ul>
        </div>
      </div>
    `;

    // Gallery thumbnail switching
    const mainImg = document.getElementById("main-product-image");
    container.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (mainImg) {
          const nextSrc = btn.getAttribute("data-src");
          if (fallbackImg && nextSrc !== fallbackImg) {
            mainImg.setAttribute("data-fallback", fallbackImg);
            mainImg.onerror = function () {
              window.SoftlyApp.handleImageError(this);
            };
          } else {
            mainImg.onerror = null;
          }
          mainImg.src = nextSrc;
        }
      });
    });

    const waBtn = document.getElementById("order-whatsapp-btn");
    function syncWhatsAppHref() {
      if (!waBtn) return;
      if (product.soldOut) {
        const brand = window.SITE_CONFIG.brandName || "";
        const restockMsg = `Hi ${brand}! Is "${product.name}" coming back in stock? Please let me know.`;
        waBtn.href = window.SoftlyStore.buildWhatsAppLink(restockMsg);
        return;
      }
      const msg = window.SoftlyStore.buildSingleProductWhatsAppMessage(
        product,
        selectedSize,
        selectedColor,
        quantity
      );
      waBtn.href = window.SoftlyStore.buildWhatsAppLink(msg);
    }

    // Color selector
    const colorLabel = document.getElementById("selected-color-label");
    container.querySelectorAll(".color-swatch").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".color-swatch").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        selectedColor = btn.getAttribute("data-color");
        if (colorLabel) colorLabel.textContent = selectedColor;
        syncWhatsAppHref();
      });
    });

    // Size selector
    const sizeLabel = document.getElementById("selected-size-label");
    container.querySelectorAll(".size-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".size-pill").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        selectedSize = btn.getAttribute("data-size");
        if (sizeLabel) sizeLabel.textContent = selectedSize;
        syncWhatsAppHref();
      });
    });

    // Quantity controls
    const qtyInput = document.getElementById("qty-input");
    const minusBtn = document.getElementById("qty-minus");
    const plusBtn = document.getElementById("qty-plus");

    function setQty(val) {
      quantity = Math.max(1, Math.min(20, parseInt(val, 10) || 1));
      if (qtyInput) qtyInput.value = quantity;
      syncWhatsAppHref();
    }

    if (minusBtn) minusBtn.addEventListener("click", () => setQty(quantity - 1));
    if (plusBtn) plusBtn.addEventListener("click", () => setQty(quantity + 1));
    if (qtyInput) qtyInput.addEventListener("change", (e) => setQty(e.target.value));

    syncWhatsAppHref();

    // Sold-out state: lock the options and the Add to Bag button
    if (product.soldOut) {
      container.classList.add("is-sold-out");
      container
        .querySelectorAll(".color-swatch, .size-pill, .qty-btn, #qty-input")
        .forEach((el) => {
          el.disabled = true;
        });
      const soldAddBtn = document.getElementById("add-to-cart-btn");
      if (soldAddBtn) {
        soldAddBtn.disabled = true;
        soldAddBtn.textContent = "Sold out";
      }
      if (waBtn) waBtn.textContent = "Ask when it's back";
    }

    // Add to Cart
    const addBtn = document.getElementById("add-to-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        if (product.soldOut) return;
        window.SoftlyStore.addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          size: selectedSize,
          color: selectedColor,
          image: product.image,
          quantity
        });
        window.SoftlyApp.showToast(`Added "${product.name}" to your bag`);
      });
    }

    // Related Products
    const relatedGrid = document.getElementById("related-products-grid");
    if (relatedGrid) {
      const related = products
        .filter((p) => p.id !== product.id && p.category === product.category)
        .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
        .slice(0, 4);
      relatedGrid.innerHTML = related.map(window.SoftlyApp.renderProductCard).join("");
    }
  }

  function initCartPage() {
    const cartWrap = document.getElementById("cart-container");
    if (!cartWrap) return;

    function renderCart() {
      const products = window.PRODUCTS || [];
      const cart = window.SoftlyStore.getCart();
      const subtotal = window.SoftlyStore.getCartSubtotal();
      const waCheckoutHref = window.SoftlyStore.buildWhatsAppLink(
        window.SoftlyStore.buildCartWhatsAppMessage()
      );

      if (!cart.length) {
        cartWrap.innerHTML = `
          <div class="empty-state">
            <h2>Your bag is currently empty</h2>
            <p>Explore our gentle everyday pieces and add your favourites here.</p>
            <a href="shop.html" class="btn btn-primary">Browse Collection</a>
          </div>
        `;
        return;
      }

      cartWrap.innerHTML = `
        <div class="cart-layout">
          <div class="cart-items">
            ${cart
              .map(
                (item, index) => {
                  const matchedProduct = products.find((p) => p.id === item.id);
                  const itemSoldOut = !!(matchedProduct && matchedProduct.soldOut);
                  const fallbackImg =
                    (matchedProduct && matchedProduct.fallbackImage) ||
                    (item.image && /\.svg(\?|$)/i.test(item.image) ? item.image : "images/logo.svg");
                  const primaryImg = (matchedProduct && matchedProduct.image) || item.image || fallbackImg;
                  const fallbackAttrs =
                    fallbackImg && primaryImg !== fallbackImg
                      ? window.SoftlyApp.buildImageFallbackAttrs(fallbackImg)
                      : "";
                  return `
              <article class="cart-item${itemSoldOut ? " is-unavailable" : ""}" data-index="${index}">
                <a href="product.html?id=${encodeURIComponent(item.id)}" class="cart-item-img">
                  <img src="${primaryImg}" alt="${item.name}" loading="lazy" width="120" height="144" ${fallbackAttrs} />
                </a>
                <div class="cart-item-details">
                  <div class="cart-item-head">
                    <h3><a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a></h3>
                    <button type="button" class="remove-item-btn" data-remove="${index}" aria-label="Remove ${item.name}">
                      Remove
                    </button>
                  </div>
                  <p class="cart-item-variant">Size: ${item.size} &bull; Color: ${item.color}</p>
                  ${itemSoldOut ? `<p class="cart-item-unavailable">No longer available &mdash; not included in your order. Please remove it.</p>` : ""}
                  <div class="cart-item-bottom">
                    ${
                      itemSoldOut
                        ? `<span class="qty-display">Qty: ${item.quantity}</span>`
                        : `<div class="qty-control qty-control-sm">
                      <button type="button" class="qty-btn" data-dec="${index}" aria-label="Decrease quantity">−</button>
                      <span class="qty-display">${item.quantity}</span>
                      <button type="button" class="qty-btn" data-inc="${index}" aria-label="Increase quantity">+</button>
                    </div>`
                    }
                    <strong class="cart-item-price">
                      ${itemSoldOut ? "Unavailable" : window.SoftlyStore.formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                </div>
              </article>
            `;
                }
              )
              .join("")}
          </div>

          <aside class="cart-summary">
            <h2>Order Summary</h2>
            <div class="summary-row">
              <span>Items (${window.SoftlyStore.getCartCount()})</span>
              <span>${window.SoftlyStore.formatPrice(subtotal)}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>Calculated on WhatsApp</span>
            </div>
            <div class="summary-total">
              <span>Subtotal</span>
              <strong>${window.SoftlyStore.formatPrice(subtotal)}</strong>
            </div>
            ${
              window.SoftlyStore.getCartCount() > 0
                ? `<a
              href="${waCheckoutHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp btn-block"
              id="checkout-whatsapp-btn"
            >
              Checkout on WhatsApp
            </a>`
                : `<button type="button" class="btn btn-whatsapp btn-block" id="checkout-whatsapp-btn" disabled>
              Nothing available to order
            </button>`
            }
            <a href="shop.html" class="btn btn-secondary btn-block">Continue Shopping</a>
            <button type="button" class="clear-cart-link" id="clear-cart-btn">Clear Bag</button>
          </aside>
        </div>
      `;

      cartWrap.querySelectorAll("[data-dec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-dec"));
          const current = cart[idx] ? cart[idx].quantity : 1;
          window.SoftlyStore.updateQuantity(idx, current - 1);
          renderCart();
        });
      });

      cartWrap.querySelectorAll("[data-inc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-inc"));
          const current = cart[idx] ? cart[idx].quantity : 1;
          window.SoftlyStore.updateQuantity(idx, current + 1);
          renderCart();
        });
      });

      cartWrap.querySelectorAll("[data-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-remove"));
          window.SoftlyStore.removeItem(idx);
          renderCart();
        });
      });

      const clearBtn = document.getElementById("clear-cart-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          window.SoftlyStore.clearCart();
          renderCart();
        });
      }
    }

    renderCart();
  }

  function initAboutPage() {
    const cfg = window.SITE_CONFIG;
    const aboutHero = document.getElementById("about-story-content");
    if (aboutHero && cfg.story) {
      aboutHero.innerHTML = `
        <div class="story-grid">
          <div class="story-media reveal">
            <img src="${cfg.story.image}" alt="${cfg.story.imageAlt}" loading="lazy" width="560" height="520" />
          </div>
          <div class="story-copy reveal">
            <span class="eyebrow">${cfg.story.eyebrow}</span>
            <h2>${cfg.story.title}</h2>
            ${cfg.story.paragraphs.map((p) => `<p>${p}</p>`).join("")}
            <p>Visit our studio at <strong>${cfg.address}</strong> or chat with our stylists directly for custom sizing and fabric guidance.</p>
            <div class="hero-actions">
              <a href="shop.html" class="btn btn-primary">Explore the Collection</a>
              <a href="contact.html" class="btn btn-secondary">Visit Our Store</a>
            </div>
          </div>
        </div>
      `;
    }
  }

  function initContactPage() {
    const cfg = window.SITE_CONFIG;
    const infoEl = document.getElementById("contact-details-card");
    if (infoEl) {
      const waLink = window.SoftlyStore.buildWhatsAppLink(cfg.whatsappGreeting);
      infoEl.innerHTML = `
        <h2>Visit ${cfg.brandName}</h2>
        <p class="contact-lead">Have a question about sizing, custom orders, or visiting our boutique? We’re always happy to help.</p>
        <ul class="contact-list">
          <li>
            <strong>Address</strong>
            <span>${cfg.address}</span>
          </li>
          <li>
            <strong>Phone</strong>
            <a href="tel:${cfg.phone.replace(/\s+/g, "")}">${cfg.phone}</a>
          </li>
          <li>
            <strong>Email</strong>
            <a href="mailto:${cfg.email}">${cfg.email}</a>
          </li>
          <li>
            <strong>Store Hours</strong>
            <span>${cfg.storeHours}</span>
          </li>
          <li>
            <strong>Instagram</strong>
            <a href="${cfg.instagramUrl}" target="_blank" rel="noopener noreferrer">${cfg.instagramHandle}</a>
          </li>
        </ul>
        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          Message Us on WhatsApp
        </a>
      `;
    }

    const mapAddress = document.getElementById("map-address-label");
    if (mapAddress) {
      mapAddress.textContent = cfg.address;
    }

    const form = document.getElementById("contact-form");
    const status = document.getElementById("contact-form-status");
    if (form && status) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("#contact-name").value.trim();
        const email = form.querySelector("#contact-email").value.trim();
        const message = form.querySelector("#contact-message").value.trim();

        if (!name || !email || !message) {
          status.textContent = "Please fill in your name, email, and message.";
          status.className = "form-status is-error";
          return;
        }

        const waMsg = `Hi ${cfg.brandName}! My name is ${name} (${email}). ${message}`;
        const waUrl = window.SoftlyStore.buildWhatsAppLink(waMsg);

        status.innerHTML = `
          Thank you, <strong>${name}</strong>! Your note is ready. For an instant reply,
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer">send this message on WhatsApp</a>.
        `;
        status.className = "form-status is-success";
        form.reset();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SoftlyApp.init();
    const page = document.body.getAttribute("data-page");

    if (page === "home") initHomePage();
    if (page === "shop") initShopPage();
    if (page === "product") initProductPage();
    if (page === "cart") initCartPage();
    if (page === "about") initAboutPage();
    if (page === "contact") initContactPage();

    window.SoftlyApp.setupScrollReveal();
  });
})();