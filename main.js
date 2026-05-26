// -- DATA --
const products = [
  { id: 1,  name: "Air Zoom Pegasus 41",   brand: "Nike",        price: 1850000, cat: "running",    emoji: "👟", isNew: true,  tags: ["Cushioned", "Breathable", "Daily trainer"] },
  { id: 2,  name: "Ultraboost 24",          brand: "Adidas",      price: 2400000, cat: "running",    emoji: "🏃", isNew: false, tags: ["Boost foam", "Stretchweb", "Responsive"] },
  { id: 3,  name: "Fresh Foam X 1080v13",   brand: "New Balance", price: 2200000, cat: "running",    emoji: "👟", isNew: true,  tags: ["Max cushion", "Long run", "Plush"] },
  { id: 4,  name: "Gel-Nimbus 26",          brand: "ASICS",       price: 2100000, cat: "running",    emoji: "🏃", isNew: false, tags: ["Gel tech", "Neutral", "Endurance"] },
  { id: 5,  name: "Cortez",                 brand: "Nike",        price: 1100000, cat: "lifestyle",  emoji: "✨", isNew: false, tags: ["Classic", "Heritage", "Icon"] },
  { id: 6,  name: "Samba OG",               brand: "Adidas",      price: 1450000, cat: "lifestyle",  emoji: "⚡", isNew: false, tags: ["Gum sole", "Low profile", "Iconic"] },
  { id: 7,  name: "550",                    brand: "New Balance", price: 1350000, cat: "lifestyle",  emoji: "🌿", isNew: true,  tags: ["Retro", "Versatile", "Clean"] },
  { id: 8,  name: "Chuck 70 Hi",            brand: "Converse",    price: 950000,  cat: "lifestyle",  emoji: "🖤", isNew: false, tags: ["Canvas", "High-top", "Timeless"] },
  { id: 9,  name: "Air Jordan 1 Retro Hi",  brand: "Nike",        price: 2800000, cat: "basketball", emoji: "🏀", isNew: true,  tags: ["OG colourway", "Ankle support", "Legend"] },
  { id: 10, name: "LeBron NXXT Gen",        brand: "Nike",        price: 2600000, cat: "basketball", emoji: "🏀", isNew: false, tags: ["ZoomX", "Wide base", "Power"] },
  { id: 11, name: "Harden Vol.8",           brand: "Adidas",      price: 2300000, cat: "basketball", emoji: "🔥", isNew: true,  tags: ["Torsion bar", "Court grip", "Speed"] },
  { id: 12, name: "KD17",                   brand: "Nike",        price: 2500000, cat: "basketball", emoji: "🏀", isNew: false, tags: ["Lightweight", "React foam", "Lock-down"] },
  { id: 13, name: "Sk8-Hi",                 brand: "Vans",        price: 900000,  cat: "skate",      emoji: "🛹", isNew: false, tags: ["Ankle pad", "Waffle outsole", "Classic"] },
  { id: 14, name: "Old Skool",              brand: "Vans",        price: 780000,  cat: "skate",      emoji: "🛹", isNew: false, tags: ["Durable", "Low-top", "Sidestripe"] },
  { id: 15, name: "Chukka Boot",            brand: "Vans",        price: 850000,  cat: "skate",      emoji: "🌊", isNew: true,  tags: ["Padded collar", "Vulcanised", "Grip"] },
  { id: 16, name: "Busenitz Pro",           brand: "Adidas",      price: 1050000, cat: "skate",      emoji: "🛹", isNew: false, tags: ["Herringbone", "Cushioning", "Pro model"] },
  { id: 17, name: "Speedcat OG",            brand: "Adidas",      price: 1250000, cat: "lifestyle",  emoji: "🐱", isNew: true,  tags: ["Low profile", "Suede", "Racing DNA"] },
  { id: 18, name: "990v6",                  brand: "New Balance", price: 2950000, cat: "running",    emoji: "🇺🇸", isNew: false, tags: ["Made in USA", "Premium", "Heritage"] },
  { id: 19, name: "Gel-Lyte III OG",        brand: "ASICS",       price: 1600000, cat: "lifestyle",  emoji: "🍃", isNew: true,  tags: ["Split tongue", "Retro runner", "Soft"] },
  { id: 20, name: "Era",                    brand: "Vans",        price: 720000,  cat: "skate",      emoji: "🎨", isNew: false, tags: ["Low-cut", "Versatile", "Value"] },
  { id: 21, name: "React Infinity Run 4",   brand: "Nike",        price: 2050000, cat: "running",    emoji: "♾️", isNew: false, tags: ["Injury reduction", "Stable", "Soft"] },
  { id: 22, name: "Forum Low",              brand: "Adidas",      price: 1200000, cat: "basketball", emoji: "🏀", isNew: false, tags: ["Retro 80s", "Ankle strap", "Bold"] },
  { id: 23, name: "Authentics",             brand: "Vans",        price: 650000,  cat: "lifestyle",  emoji: "✌️", isNew: false, tags: ["Minimalist", "Canvas", "Everyday"] },
  { id: 24, name: "MetaSpeed Sky+",         brand: "ASICS",       price: 3500000, cat: "running",    emoji: "🚀", isNew: true,  tags: ["Carbon plate", "Race day", "Elite"] },
];

// -- STATE --
let activeFilter = "all";
let searchQuery  = "";
let sortMode     = "default";

// -- DOM REFERENCES --
const grid       = document.getElementById("grid");
const empty      = document.getElementById("empty");
const resultsBar = document.getElementById("results-bar");
const navCount   = document.getElementById("nav-count");

// -- HELPERS --

/**
 * Format a number as Indonesian Rupiah.
 * @param {number} n
 * @returns {string}
 */
function formatPrice(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

/**
 * Return a filtered and sorted copy of the products array
 * based on the current state (activeFilter, searchQuery, sortMode).
 * @returns {Array}
 */
function getFilteredProducts() {
  let list = [...products];

  // Filter by category
  if (activeFilter !== "all") {
    list = list.filter(p => p.cat === activeFilter);
  }

  // Filter by search query (name, brand, or tags)
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Sort
  if (sortMode === "price-asc")  list.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortMode === "name-asc")   list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

/**
 * Build and return the HTML string for a single product card.
 * @param {Object} product
 * @param {number} index - used for staggered animation delay
 * @returns {string}
 */
function createCardHTML(product, index) {
  const badgeHTML = product.isNew ? '<span class="badge-new">NEW</span>' : "";
  const tagsHTML  = product.tags.map(t => `<span class="tag">${t}</span>`).join("");

  return `
    <div class="card" style="animation-delay: ${index * 0.04}s">
      ${badgeHTML}
      <div class="card-img">${product.emoji}</div>
      <div class="card-body">
        <div class="card-brand">${product.brand}</div>
        <div class="card-name">${product.name}</div>
        <div class="card-tags">${tagsHTML}</div>
        <div class="card-footer">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `;
}

// -- RENDER --

/**
 * Re-render the product grid based on current state.
 */
function render() {
  const list = getFilteredProducts();

  if (list.length === 0) {
    grid.style.display = "none";
    empty.classList.add("show");
    resultsBar.innerHTML = "No results found";
    navCount.textContent = "0 products";
    return;
  }

  grid.style.display = "grid";
  empty.classList.remove("show");
  resultsBar.innerHTML = `Showing <strong>${list.length}</strong> of <strong>${products.length}</strong> products`;
  navCount.textContent = `${list.length} products`;

  grid.innerHTML = list.map((p, i) => createCardHTML(p, i)).join("");
}

// -- EVENT LISTENERS --

// Live search
document.getElementById("search").addEventListener("input", function (e) {
  searchQuery = e.target.value.trim();
  render();
});

// Category filter buttons
document.getElementById("filter-btns").addEventListener("click", function (e) {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  activeFilter = btn.dataset.cat;
  render();
});

// Sort dropdown
document.getElementById("sort").addEventListener("change", function (e) {
  sortMode = e.target.value;
  render();
});

// -- INIT --
render();
