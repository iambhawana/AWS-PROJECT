/* ==========================================
   PRINTFORGE — APP JAVASCRIPT
   ========================================== */

// ======= PRODUCT DATA =======
const PRODUCTS = [
  // ── PHONE CASES ──────────────────────────────
  {
    id: 1,
    name: "Geometric iPhone 15 Case",
    category: "phone-cases",
    categoryLabel: "Phone Cases",
    price: 549,
    originalPrice: 799,
    rating: 4.9,
    reviews: 128,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/phone_case_geo.jpg",
    desc: "Precision-fitted geometric lattice case for iPhone 15. Made from flexible PLA+ with military-grade drop protection. Available in 6 colors.",
    tags: ["iphone", "case", "geometric", "protection"],
  },
  {
    id: 13,
    name: "Dragon Scale Samsung Case",
    category: "phone-cases",
    categoryLabel: "Phone Cases",
    price: 599,
    originalPrice: 849,
    rating: 4.6,
    reviews: 97,
    badge: null,
    badgeLabel: null,
    image: "images/phone_case_geo.jpg",
    desc: "Dragon scale textured case for Samsung Galaxy S24. Layered resin print with iridescent sheen. Fits like a glove with precise cutouts.",
    tags: ["samsung", "case", "dragon", "textured"],
  },
  {
    id: 14,
    name: "Honeycomb Pixel 9 Case",
    category: "phone-cases",
    categoryLabel: "Phone Cases",
    price: 499,
    originalPrice: 699,
    rating: 4.5,
    reviews: 64,
    badge: "new",
    badgeLabel: "New",
    image: "images/phone_case_geo.jpg",
    desc: "Ultra-lightweight honeycomb lattice case for Google Pixel 9. 60% lighter than solid cases yet 3× stronger. Perfect heat dissipation.",
    tags: ["pixel", "google", "case", "honeycomb"],
  },

  // ── ACTION FIGURES ─────────────────────────────
  {
    id: 2,
    name: "Iron Man MK-50 Figure",
    category: "action-figures",
    categoryLabel: "Action Figures",
    price: 1299,
    originalPrice: 1799,
    rating: 5.0,
    reviews: 84,
    badge: "new",
    badgeLabel: "New",
    image: "images/iron_man_figure.jpg",
    desc: "Highly detailed 20cm Iron Man MK-50 action figure with articulated joints, LED chest arc reactor slot, and removable helmet. Resin-printed at 50μm.",
    tags: ["iron man", "marvel", "figure", "collectible"],
  },
  {
    id: 15,
    name: "Batman Arkham Figure",
    category: "action-figures",
    categoryLabel: "Action Figures",
    price: 1199,
    originalPrice: 1599,
    rating: 4.9,
    reviews: 73,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/iron_man_figure.jpg",
    desc: "18cm Batman Arkham Knight figure with poseable cape and dual batarangs. Hand-painted matte finish. Limited collector's edition base included.",
    tags: ["batman", "dc", "figure", "collectible"],
  },
  {
    id: 7,
    name: "Mini Dragon Figurine",
    category: "action-figures",
    categoryLabel: "Action Figures",
    price: 799,
    originalPrice: null,
    rating: 4.8,
    reviews: 62,
    badge: "new",
    badgeLabel: "New",
    image: "images/iron_man_figure.jpg",
    desc: "12cm articulated fantasy dragon figurine with poseable wings and tail. Hand-painted details, resin-cast at ultra-fine 25μm resolution.",
    tags: ["dragon", "fantasy", "figure", "poseable"],
  },
  {
    id: 16,
    name: "Naruto Sage Mode Figure",
    category: "action-figures",
    categoryLabel: "Action Figures",
    price: 1099,
    originalPrice: 1399,
    rating: 4.8,
    reviews: 115,
    badge: "sale",
    badgeLabel: "Sale",
    image: "images/iron_man_figure.jpg",
    desc: "22cm Naruto in Sage Mode, frog-eyes sculpted in UV resin. Rasengan energy effect piece included. Perfect gift for anime fans.",
    tags: ["naruto", "anime", "figure", "sage"],
  },

  // ── KEYCHAINS ─────────────────────────────────
  {
    id: 3,
    name: "Neon Skull Keychain",
    category: "keychains",
    categoryLabel: "Keychains",
    price: 199,
    originalPrice: 299,
    rating: 4.7,
    reviews: 213,
    badge: "sale",
    badgeLabel: "Sale",
    image: "images/skull_keychain.jpg",
    desc: "Vibrant multicolor skull keychain with glow-in-the-dark resin fill. Durable stainless steel ring. Perfect as a gift or personal accessory.",
    tags: ["keychain", "skull", "glow", "accessory"],
  },
  {
    id: 8,
    name: "Space Shuttle Keychain",
    category: "keychains",
    categoryLabel: "Keychains",
    price: 249,
    originalPrice: null,
    rating: 4.5,
    reviews: 148,
    badge: null,
    badgeLabel: null,
    image: "images/skull_keychain.jpg",
    desc: "Detailed 1:500 scale space shuttle keychain. PLA+ printed with matte finish. Great conversation starter for space enthusiasts.",
    tags: ["space", "shuttle", "keychain", "nasa"],
  },
  {
    id: 17,
    name: "Mini Pokéball Keychain",
    category: "keychains",
    categoryLabel: "Keychains",
    price: 179,
    originalPrice: 249,
    rating: 4.9,
    reviews: 302,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/skull_keychain.jpg",
    desc: "Iconic Pokéball keychain, hand-painted red and white with metallic hinge detail. 4cm diameter, opens to reveal a tiny Pikachu inside!",
    tags: ["pokemon", "pokeball", "keychain", "anime"],
  },
  {
    id: 18,
    name: "Geometric Crystal Keychain",
    category: "keychains",
    categoryLabel: "Keychains",
    price: 219,
    originalPrice: null,
    rating: 4.6,
    reviews: 89,
    badge: "new",
    badgeLabel: "New",
    image: "images/skull_keychain.jpg",
    desc: "12-sided dodecahedron crystal keychain, UV resin with color-shifting holographic glitter. Each one is unique due to handmade process.",
    tags: ["crystal", "geometric", "keychain", "holographic"],
  },

  // ── HOME DECOR ─────────────────────────────────
  {
    id: 6,
    name: "Mandala Wall Art Panel",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviews: 41,
    badge: "sale",
    badgeLabel: "Sale",
    image: "images/mandala_wall_art.jpg",
    desc: "Intricate 30cm mandala wall panel with 8-layer depth. Painted matte white or gold. Comes ready-to-mount with hidden wall anchors.",
    tags: ["mandala", "wall art", "decor", "home"],
  },
  {
    id: 10,
    name: "Hexagonal Planter Pod",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: 699,
    originalPrice: null,
    rating: 4.6,
    reviews: 88,
    badge: null,
    badgeLabel: null,
    image: "images/mandala_wall_art.jpg",
    desc: "Stackable hexagonal planter system for succulents and small plants. Printed in bio-degradable PLA. Drainage hole included.",
    tags: ["planter", "hexagonal", "decor", "plants"],
  },
  {
    id: 19,
    name: "Geometric Candle Holder",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: 849,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 56,
    badge: "new",
    badgeLabel: "New",
    image: "images/mandala_wall_art.jpg",
    desc: "Modern 3D printed geometric candle holder set of 3. Creates stunning shadow patterns when lit. Flame-resistant PETG material.",
    tags: ["candle", "geometric", "decor", "home"],
  },
  {
    id: 20,
    name: "Voronoi Lamp Shade",
    category: "home-decor",
    categoryLabel: "Home Decor",
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 33,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/mandala_wall_art.jpg",
    desc: "Stunning Voronoi pattern lampshade that casts breathtaking geometric light patterns on walls. E27 socket compatible. 25cm diameter.",
    tags: ["lamp", "voronoi", "light", "decor"],
  },

  // ── DESK ACCESSORIES ───────────────────────────
  {
    id: 4,
    name: "Voronoi Desk Organizer",
    category: "desk-accessories",
    categoryLabel: "Desk Accessories",
    price: 899,
    originalPrice: null,
    rating: 4.8,
    reviews: 56,
    badge: "new",
    badgeLabel: "New",
    image: "images/desk_organizer.jpg",
    desc: "Stunning Voronoi-patterned multi-compartment desk organizer for pens, cables, and stationery. Printed in premium matte PETG for a modern finish.",
    tags: ["desk", "organizer", "voronoi", "office"],
  },
  {
    id: 11,
    name: "Cable Management Clips",
    category: "desk-accessories",
    categoryLabel: "Desk Accessories",
    price: 149,
    originalPrice: null,
    rating: 4.4,
    reviews: 304,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/desk_organizer.jpg",
    desc: "Set of 10 self-adhesive cable management clips. Fits cables 2–8mm wide. Strong PLA with 3M adhesive backing included.",
    tags: ["cable", "management", "desk", "organizer"],
  },
  {
    id: 21,
    name: "Monitor Stand Riser",
    category: "desk-accessories",
    categoryLabel: "Desk Accessories",
    price: 1299,
    originalPrice: 1699,
    rating: 4.7,
    reviews: 44,
    badge: "new",
    badgeLabel: "New",
    image: "images/desk_organizer.jpg",
    desc: "Elevated monitor/laptop stand with under-shelf drawer for accessories. Honeycomb base for airflow. Supports up to 10kg. PETG-reinforced.",
    tags: ["monitor", "stand", "desk", "ergonomic"],
  },
  {
    id: 22,
    name: "Phone & Tablet Stand",
    category: "desk-accessories",
    categoryLabel: "Desk Accessories",
    price: 399,
    originalPrice: 549,
    rating: 4.5,
    reviews: 128,
    badge: "sale",
    badgeLabel: "Sale",
    image: "images/desk_organizer.jpg",
    desc: 'Adjustable 3D printed dual-slot phone and tablet stand. Folds flat for travel. Compatible with all phone sizes and tablets up to 13".',
    tags: ["phone", "stand", "tablet", "desk"],
  },

  // ── JEWELRY ────────────────────────────────────
  {
    id: 9,
    name: "Crystal Pendant Necklace",
    category: "jewelry",
    categoryLabel: "Jewelry",
    price: 449,
    originalPrice: 649,
    rating: 4.7,
    reviews: 73,
    badge: "sale",
    badgeLabel: "Sale",
    image: "images/crystal_pendant.jpg",
    desc: "Geometric crystal pendant made from clear UV resin with embedded glitter and color flakes. Comes on an 18-inch stainless steel chain.",
    tags: ["jewelry", "necklace", "crystal", "pendant"],
  },
  {
    id: 12,
    name: "Geometric Ring Set",
    category: "jewelry",
    categoryLabel: "Jewelry",
    price: 349,
    originalPrice: 499,
    rating: 4.8,
    reviews: 51,
    badge: "new",
    badgeLabel: "New",
    image: "images/crystal_pendant.jpg",
    desc: "Set of 3 geometric statement rings in silver-painted resin. Adjustable sizing available. Nickel-free and hypoallergenic.",
    tags: ["ring", "geometric", "jewelry", "set"],
  },
  {
    id: 23,
    name: "Galaxy Resin Earrings",
    category: "jewelry",
    categoryLabel: "Jewelry",
    price: 299,
    originalPrice: 449,
    rating: 4.9,
    reviews: 94,
    badge: "hot",
    badgeLabel: "Hot",
    image: "images/crystal_pendant.jpg",
    desc: "Teardrop-shaped UV resin earrings with galaxy nebula effect inside — real dried flowers and iridescent pigments embedded. Surgical steel posts.",
    tags: ["earrings", "galaxy", "resin", "jewelry"],
  },
  {
    id: 24,
    name: "Infinity Bracelet",
    category: "jewelry",
    categoryLabel: "Jewelry",
    price: 379,
    originalPrice: null,
    rating: 4.6,
    reviews: 38,
    badge: "new",
    badgeLabel: "New",
    image: "images/crystal_pendant.jpg",
    desc: "Flexible 3D printed infinity-pattern bracelet in translucent neon resin. Stretchy TPU links for comfortable all-day wear. 3 sizes available.",
    tags: ["bracelet", "infinity", "resin", "jewelry"],
  },
];

// ======= STATE =======
let cart = JSON.parse(localStorage.getItem("pf_cart") || "[]");
let activeFilter = "all";

// ======= INIT =======
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(PRODUCTS);
  updateCartUI();
  initNavbar();
  initAnimations();
  updateCategoryCounts();
});

// ======= NAVBAR =======
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    updateActiveNavLink();
  });

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  document.getElementById("searchBtn").addEventListener("click", openSearch);
  document.getElementById("cartBtn").addEventListener("click", toggleCart);
}

function updateActiveNavLink() {
  const sections = ["home", "products", "categories", "about", "contact"];
  const links = document.querySelectorAll(".nav-link");
  let current = "";
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 100) current = id;
  });
  links.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    );
  });
}

// ======= SCROLL ANIMATIONS =======
function initAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll(
      ".feature-card, .testimonial-card, .category-card, .contact-item",
    )
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      observer.observe(el);
    });
}

// Update category counts dynamically
function updateCategoryCounts() {
  const counts = {};
  PRODUCTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  document.querySelectorAll(".category-card").forEach((card) => {
    const cat = card.dataset.category;
    const countEl = card.querySelector(".cat-count");
    if (countEl && counts[cat]) countEl.textContent = `${counts[cat]} products`;
  });
}

// ======= PRODUCTS =======
function getProductBg(p) {
  const gradients = {
    "phone-cases": "linear-gradient(135deg, #1e1333 0%, #2d1b69 100%)",
    "action-figures": "linear-gradient(135deg, #1a0a0a 0%, #3d1515 100%)",
    keychains: "linear-gradient(135deg, #031d26 0%, #083d55 100%)",
    "home-decor": "linear-gradient(135deg, #0d1f12 0%, #1a4028 100%)",
    "desk-accessories": "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
    jewelry: "linear-gradient(135deg, #1a0a26 0%, #2e1065 100%)",
  };
  return (
    gradients[p.category] || "linear-gradient(135deg, #111327 0%, #1e1b4b 100%)"
  );
}

function renderProducts(products) {
  const grid = document.getElementById("productsGrid");
  if (products.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-secondary);font-size:18px;">No products found 😔</div>`;
    return;
  }
  grid.innerHTML = products
    .map(
      (p, i) => `
    <div class="product-card" id="product-${p.id}" onclick="openModal(${p.id})" style="animation-delay:${(i % 8) * 0.07}s">
      <div class="product-img-wrap">
        ${
          p.image
            ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />`
            : ""
        }
        <div class="product-img-fallback" style="width:100%;height:100%;background:${getProductBg(p)};display:${p.image ? "none" : "flex"};align-items:center;justify-content:center;font-size:72px;position:absolute;inset:0;"></div>
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badgeLabel}</span>` : ""}
        <div class="product-actions-hover">
          <button class="btn-primary" style="font-size:12px;padding:8px 14px;" onclick="event.stopPropagation();addToCart(${p.id})">
            <span>Add to Cart</span>
          </button>
          <button class="btn-ghost" style="font-size:12px;padding:8px 14px;" onclick="event.stopPropagation();openModal(${p.id})">
            <span>Quick View</span>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryLabel}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars-small">${getStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div>
            <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
            ${p.originalPrice ? `<span class="price-original">₹${p.originalPrice.toLocaleString("en-IN")}</span>` : ""}
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">+ Cart</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0))
  );
}

// ======= FILTER =======
function filterProducts(category) {
  activeFilter = category;

  document
    .querySelectorAll(".filter-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const btn = document.getElementById(`filter-${category}`);
  if (btn) btn.classList.add("active");

  document.querySelectorAll(".category-card").forEach((card) => {
    card.style.borderColor =
      card.dataset.category === category ? "rgba(139,92,246,0.5)" : "";
  });

  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);
  renderProducts(filtered);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ======= MODAL =======
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : null;

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-layout">
      <div class="modal-img">
        ${
          p.image
            ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-xl) 0 0 var(--radius-xl);" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />`
            : ""
        }
        <div style="width:100%;height:100%;background:${getProductBg(p)};display:${p.image ? "none" : "flex"};align-items:center;justify-content:center;font-size:120px;border-radius:var(--radius-xl) 0 0 var(--radius-xl);"></div>
      </div>
      <div class="modal-details">
        <div class="modal-category">${p.categoryLabel}</div>
        <h2 class="modal-name">${p.name}</h2>
        <div class="modal-rating">
          <span class="stars-small" style="font-size:16px;color:#f59e0b;">${getStars(p.rating)}</span>
          <span style="font-size:14px;color:var(--text-secondary)">${p.rating} · ${p.reviews} reviews</span>
          ${discount ? `<span style="background:rgba(239,68,68,0.15);color:#ef4444;font-size:12px;font-weight:700;padding:3px 8px;border-radius:100px;">${discount}% OFF</span>` : ""}
        </div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-price-row">
          <span class="modal-price" style="color:var(--accent-purple)">₹${p.price.toLocaleString("en-IN")}</span>
          ${p.originalPrice ? `<span class="modal-price-orig">₹${p.originalPrice.toLocaleString("en-IN")}</span>` : ""}
        </div>
        <div class="modal-actions">
          <button class="btn-primary full-width" onclick="addToCart(${p.id});closeModal()">
            <span>🛒 Add to Cart</span>
          </button>
          <button class="btn-ghost full-width" onclick="buyNow(${p.id})">
            ⚡ Buy Now
          </button>
        </div>
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border);display:flex;gap:16px;flex-wrap:wrap;">
          <span style="font-size:12px;color:var(--text-muted)">🚚 Free shipping above ₹999</span>
          <span style="font-size:12px;color:var(--text-muted)">🔄 Easy returns</span>
          <span style="font-size:12px;color:var(--text-muted)">🌱 Eco-friendly print</span>
        </div>
      </div>
    </div>
  `;

  document.getElementById("modalOverlay").classList.add("active");
  document.getElementById("productModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.getElementById("productModal").classList.remove("active");
  document.body.style.overflow = "";
}

// ======= CART =======
function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✅ "${product.name}" added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem("pf_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = total;

  const totalPrice = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  document.getElementById("cartTotal").textContent =
    `₹${totalPrice.toLocaleString("en-IN")}`;
  document.getElementById("cartFooter").style.display =
    cart.length > 0 ? "flex" : "none";
  document.getElementById("cartEmpty").style.display =
    cart.length === 0 ? "block" : "none";
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");

  container.querySelectorAll(".cart-item").forEach((el) => el.remove());

  if (cart.length === 0) {
    emptyEl.style.display = "block";
    return;
  }
  emptyEl.style.display = "none";

  cart.forEach((item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    if (!p) return;

    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <div style="width:70px;height:70px;border-radius:var(--radius-sm);overflow:hidden;flex-shrink:0;">
        ${
          p.image
            ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.style.background='${getProductBg(p)}';this.remove()" />`
            : `<div style="width:100%;height:100%;background:${getProductBg(p)};display:flex;align-items:center;justify-content:center;font-size:28px;"></div>`
        }
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">₹${(p.price * item.qty).toLocaleString("en-IN")}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${p.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${p.id})" aria-label="Remove">🗑️</button>
    `;
    container.appendChild(el);
  });

  updateCartUI();
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  const isOpen = sidebar.classList.contains("active");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.style.overflow = isOpen ? "" : "hidden";

  if (!isOpen) renderCartItems();
}

function checkout() {
  if (cart.length === 0) return;
  showToast("🚀 Redirecting to checkout...");
  setTimeout(() => {
    toggleCart();
    showToast("✅ Order placed! Thank you for shopping with PrintForge 🎉");
    cart = [];
    saveCart();
    updateCartUI();
  }, 1500);
}

function buyNow(id) {
  addToCart(id);
  closeModal();
  setTimeout(toggleCart, 300);
}

// ======= SEARCH =======
function openSearch() {
  document.getElementById("searchOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("searchInput").focus(), 100);
}

function closeSearch() {
  document.getElementById("searchOverlay").classList.remove("active");
  document.getElementById("searchInput").value = "";
  document.getElementById("searchResults").innerHTML = "";
  document.body.style.overflow = "";
}

function searchProducts(query) {
  const results = document.getElementById("searchResults");
  if (!query.trim()) {
    results.innerHTML = "";
    return;
  }

  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)),
  );

  if (matches.length === 0) {
    results.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:32px;color:var(--text-secondary);">No results for "${query}"</div>`;
    return;
  }

  results.innerHTML = matches
    .slice(0, 6)
    .map(
      (p) => `
    <div class="search-result-item" onclick="closeSearch();openModal(${p.id})">
      <div style="width:56px;height:56px;border-radius:var(--radius-sm);overflow:hidden;flex-shrink:0;">
        ${
          p.image
            ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
            : `<div style="width:100%;height:100%;background:${getProductBg(p)};display:flex;align-items:center;justify-content:center;font-size:24px;"></div>`
        }
      </div>
      <div>
        <h4>${p.name}</h4>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">${p.categoryLabel}</div>
        <span>₹${p.price.toLocaleString("en-IN")}</span>
      </div>
    </div>
  `,
    )
    .join("");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSearch();
    closeModal();
  }
});

// ======= NEWSLETTER =======
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById("nlEmail").value;
  if (!email) return;
  document.getElementById("nlForm").style.display = "none";
  document.getElementById("nlSuccess").classList.add("visible");
  showToast(`📧 Subscribed with ${email}!`);
}

// ======= CONTACT =======
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = "Sending...";
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById("formSuccess").classList.add("visible");
    btn.textContent = "✅ Sent!";
    e.target.reset();
    setTimeout(() => {
      document.getElementById("formSuccess").classList.remove("visible");
      btn.innerHTML =
        '<span>Send Message</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
      btn.disabled = false;
    }, 4000);
  }, 1000);
}

// ======= TOAST =======
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3000);
}
