/* =========================================================
   Aurova Venture: site script
   Edit CONFIG, GROUPS, CATEGORIES and PRODUCTS below to update the site.
   ========================================================= */
document.documentElement.classList.add("js");

const CONFIG = {
  // TODO: add the business WhatsApp number in international format, digits only
  // (e.g. "2348012345678"). With a number set, checkout opens WhatsApp with the
  // order already typed in. Without it, the order is copied to the clipboard and
  // the WhatsApp Business link below is opened instead.
  whatsappNumber: "",
  whatsappLink: "https://wa.me/message/L7LZMISS2E53L1",
  email: "aurovaventure35@gmail.com",
  currency: "₦",
  storageKey: "aurova-cart-v2",
};

/* Product groups, as on the Aurova price list. Order = display order. */
const GROUPS = {
  hair: "Hair Care",
  carrier: "Carrier Oils",
  essential: "Essential Oils",
};

/* ---------------------------------------------------------
   Categories (the scrolling photo cards)
   `image`: a product photo for the card. null shows a drawn icon = photo still needed.
   `filter`: "group:<id>" or "col:<id>"; `enquire` opens WhatsApp instead.
   --------------------------------------------------------- */
const IMG = "images/products/";
const CATEGORIES = [
  { id: "cleanse",   name: "Shampoos & Conditioners", filter: "col:cleanse",     image: IMG + "herbal-revive-shampoo.jpg", shape: "pump",    tint: "grey",  short: "SHAMPOO" },
  { id: "style",     name: "Butters, Gels & Mists",   filter: "col:style",       image: IMG + "hair-butter.jpg",           shape: "jar",     tint: "cream", short: "BUTTER" },
  // Real photo of all three sizes; `low` starts the photo lower so the bottle tips don't sit under the title
  { id: "scalp",     name: "Scalp Restore Oil",       filter: "col:scalp",       image: "images/lifestyle/scalp-restore-sizes.jpg", low: true, shape: "dropper", tint: "gold", short: "SCALP", meta: "30 · 50 · 100 ml" },
  { id: "carrier",   name: "Carrier Oils",            filter: "group:carrier",   image: IMG + "carrot-glow-oil.jpg",       shape: "bottle",  tint: "gold",  short: "OIL" },
  // TODO: photo needed
  { id: "essential", name: "Essential Oils",          filter: "group:essential", image: null,                              shape: "dropper", tint: "amber", short: "ESSENCE" },
  // TODO: photo needed
  { id: "more",      name: "Perfumes & Creams",       enquire: "Hello Aurova Venture, I'd like to ask about your perfumes and creams. What's available?",
                                                                                 image: null,                              shape: "perfume", tint: "cream", short: "PARFUM", meta: "Ask us what's in stock" },
];

/* ---------------------------------------------------------
   Products, from the Aurova Venture price list.
   `variants`: one entry per size; `size` may be null when not stated.
   `image`: product photo in images/products/. null = drawn icon (photo still needed).
   `collection`: a CATEGORIES id (used for counts and the Explore buttons)
   --------------------------------------------------------- */
const PRODUCTS = [
  // Hair care
  { id: "herbal-revive-shampoo",      name: "Herbal Revive Shampoo",      type: "Shampoo",     group: "hair", collection: "cleanse", variants: [{ size: "250 ml", price: 7000 }], image: IMG + "herbal-revive-shampoo.jpg", shape: "pump",  tint: "grey",  short: "SHAMPOO" },
  { id: "hydrating-silk-conditioner", name: "Hydrating Silk Conditioner", type: "Conditioner", group: "hair", collection: "cleanse", variants: [{ size: "250 ml", price: 7000 }], image: IMG + "silk-conditioner.jpg",      shape: "pump",  tint: "rose",  short: "SILK" },
  { id: "deep-moisture-conditioner",  name: "Deep Moisture Conditioner",  type: "Deep conditioner", group: "hair", collection: "cleanse", variants: [{ size: "250 ml", price: 8000 }], image: IMG + "deep-conditioner.jpg", shape: "jar", tint: "cream", short: "MOISTURE" },
  { id: "hydra-seal-gel",             name: "Hydra Seal Gel",             type: "Hair gel",    group: "hair", collection: "style",   variants: [{ size: null, price: 6000 }],     image: IMG + "hydra-seal-gel.jpg",        shape: "jar",   tint: "sage",  short: "SEAL" },
  { id: "root-revival-butter",        name: "Root Revival Butter",        type: "Hair butter · Leave-in", group: "hair", collection: "style", variants: [{ size: "250 ml", price: 6000 }], image: IMG + "hair-butter.jpg", shape: "jar", tint: "cream", short: "ROOT" },
  { id: "hydra-mist",                 name: "Hydra Mist Spray",           type: "Hair mist",   group: "hair", collection: "style",   variants: [{ size: "250 ml", price: 5000 }], image: IMG + "hydra-mist-spray.jpg",      shape: "spray", tint: "sage",  short: "HYDRA" },
  { id: "scalp-restore-oil",          name: "Scalp Restore Oil",          type: "Scalp oil",   group: "hair", collection: "scalp",
    variants: [{ size: "30 ml", price: 4000 }, { size: "50 ml", price: 6000 }, { size: "100 ml", price: 12000 }], image: IMG + "scalp-restore-oil.jpg", shape: "dropper", tint: "gold", short: "SCALP" },

  // Carrier oils
  { id: "coconut-nourish-oil",   name: "Coconut Nourish Oil",   type: "Carrier oil", group: "carrier", collection: "carrier", variants: [{ size: "100 ml", price: 6000 }], image: IMG + "coconut-nourish-oil.jpg", shape: "bottle", tint: "grey",  short: "COCONUT" },
  { id: "turmeric-radiance-oil", name: "Turmeric Radiance Oil", type: "Carrier oil", group: "carrier", collection: "carrier", variants: [{ size: null, price: 6000 }],     image: null /* TODO: photo needed */,    shape: "bottle", tint: "gold",  short: "TURMERIC" },
  { id: "carrot-glow-oil",       name: "Carrot Glow Oil",       type: "Carrier oil", group: "carrier", collection: "carrier", variants: [{ size: "100 ml", price: 6000 }], image: IMG + "carrot-glow-oil.jpg",     shape: "bottle", tint: "peach", short: "CARROT" },
  { id: "avocado-oil",           name: "Avocado Oil",           type: "Carrier oil", group: "carrier", collection: "carrier", variants: [{ size: null, price: 6000 }],     image: null /* TODO: photo needed */,    shape: "bottle", tint: "sage",  short: "AVOCADO" },

  // Essential oils (TODO: photos needed for all four)
  { id: "castor-oil",       name: "Castor Oil",       type: "Essential oil", group: "essential", collection: "essential", variants: [{ size: null, price: 7000 }], image: null, shape: "dropper", tint: "amber", short: "CASTOR" },
  { id: "rosemary-oil",     name: "Rosemary Oil",     type: "Essential oil", group: "essential", collection: "essential", variants: [{ size: null, price: 7000 }], image: null, shape: "dropper", tint: "amber", short: "ROSEMARY" },
  { id: "sweet-almond-oil", name: "Sweet Almond Oil", type: "Essential oil", group: "essential", collection: "essential", variants: [{ size: null, price: 7000 }], image: null, shape: "dropper", tint: "amber", short: "ALMOND" },
  { id: "tea-tree-oil",     name: "Tea Tree Oil",     type: "Essential oil", group: "essential", collection: "essential", variants: [{ size: null, price: 7000 }], image: null, shape: "dropper", tint: "amber", short: "TEA TREE" },
];

/* ---------------------------------------------------------
   Product details shown in the product window (click a product).
   Benefit words come from the product labels. Scalp Restore Oil's
   wording is from the real bottle in the customer photos.
   TODO (owner): check each line. You can add:
     ingredients: "…"   (only confirmed ingredients; customers with allergies rely on this)
     use: "…"           (how to use)
   --------------------------------------------------------- */
const DETAILS = {
  "herbal-revive-shampoo":      { benefits: ["Cleanses", "Nourishes", "Revitalizes"], about: "A herbal shampoo for a clean, refreshed scalp and soft, revived hair." },
  "hydrating-silk-conditioner": { benefits: ["Softens", "Nourishes", "Restores"], about: "A hydrating conditioner that leaves hair soft and silky after every wash." },
  "deep-moisture-conditioner":  { benefits: ["Moisturizes", "Repairs", "Revives"], about: "A rich deep conditioner for dry, thirsty hair." },
  "hydra-seal-gel":             { benefits: ["Hydrates", "Seals", "Revives"], about: "A hair gel that hydrates your hair and seals in moisture." },
  "root-revival-butter":        { benefits: ["Moisturizes", "Repairs", "Revives"], about: "A rich leave-in hair butter that moisturizes and softens hair. For all hair types." },
  "hydra-mist":                 { benefits: ["Hydrates", "Moisturizes", "Revives"], about: "A light hydrating hair mist to refresh and moisturize your hair any time of day." },
  "scalp-restore-oil":          { benefits: ["Scalp care", "Dandruff & scalp issues"], about: "A scalp treatment oil for dandruff and scalp issues, with a fine nozzle that reaches right to the scalp. Comes in 30 ml, 50 ml and 100 ml.",
                                  ingredients: "Ayurvedic herbs & essential oils" },
  "coconut-nourish-oil":        { benefits: ["Nourishes", "Evens tone", "Revitalizes"], about: "A nourishing coconut oil. For all skin types." },
  "carrot-glow-oil":            { benefits: ["Nourishes", "Evens tone", "Revitalizes"], about: "A carrot oil for a healthy, even glow. For all skin types." },
};
/* Shown when a product has no details yet (general, true for each kind of oil) */
const GENERIC_ABOUT = {
  hair: "Part of our haircare range. Ask us on WhatsApp which routine suits your hair.",
  carrier: "A carrier oil: use it on its own, or to dilute essential oils before applying them.",
  essential: "An essential oil. Essential oils are strong, so mix a few drops with a carrier oil before use.",
};

/* =========================================================
   Helpers
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const pad = (n, len = 2) => String(n).padStart(len, "0");
const money = (n) => CONFIG.currency + Number(n).toLocaleString("en-NG");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const fullName = (p, v) => (v.size && p.variants.length > 1 ? `${p.name} (${v.size})` : p.name);
const minPrice = (p) => Math.min(...p.variants.map((v) => v.price ?? Infinity));

let toastTimer;
function toast(msg, ms = 3200) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), ms);
}

/* =========================================================
   Placeholder product art (inline SVG silhouettes with an Aurova label)
   ========================================================= */
function labelSVG(x, y, w, h, short) {
  const cx = x + w / 2;
  const size = Math.min(6.2, (w - 4) / (short.length * 0.68));
  return `
    <rect class="ph-label" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>
    <path class="ph-ink" transform="translate(${cx} ${y + 9})" d="M0-5.5c1.7 2.6 3.4 4.3 3.4 6.4a3.4 3.4 0 0 1-6.8 0c0-2.1 1.7-3.8 3.4-6.4z"/>
    <text class="ph-ink" x="${cx}" y="${y + 21}" text-anchor="middle" font-family="Poppins, sans-serif" font-size="4.4" letter-spacing=".6">AUROVA</text>
    <text class="ph-ink" x="${cx}" y="${y + 21 + size + 5}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="${size.toFixed(2)}">${esc(short)}</text>
    <rect class="ph-ink" x="${cx - w * 0.3}" y="${y + h - 8}" width="${w * 0.6}" height="1.4" rx=".7" opacity=".35"/>`;
}

const SHAPES = {
  pump: (s) => `
    <rect class="ph-cap" x="22" y="18" width="22" height="5" rx="2.5"/>
    <rect class="ph-cap" x="40" y="15" width="22" height="9" rx="3"/>
    <rect class="ph-cap" x="47" y="23" width="6" height="22"/>
    <rect class="ph-cap" x="38" y="42" width="24" height="20" rx="3"/>
    <rect class="ph-body" x="29" y="60" width="42" height="112" rx="9"/>
    ${labelSVG(33, 84, 34, 62, s)}`,
  jar: (s) => `
    <rect class="ph-cap" x="12" y="84" width="76" height="24" rx="6"/>
    <rect class="ph-body" x="14" y="104" width="72" height="68" rx="10"/>
    ${labelSVG(22, 114, 56, 48, s)}`,
  dropper: (s) => `
    <ellipse class="ph-cap" cx="50" cy="34" rx="8" ry="14"/>
    <rect class="ph-cap" x="39" y="46" width="22" height="22" rx="3"/>
    <rect class="ph-body" x="28" y="66" width="44" height="106" rx="12"/>
    ${labelSVG(32, 92, 36, 58, s)}`,
  bottle: (s) => `
    <rect class="ph-cap" x="39" y="22" width="22" height="20" rx="3"/>
    <rect class="ph-body" x="42" y="40" width="16" height="12"/>
    <path class="ph-body" d="M42 50h16c0 6 14 8 14 20v92a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10V70c0-12 14-14 14-20Z"/>
    ${labelSVG(32, 92, 36, 60, s)}`,
  spray: (s) => `
    <rect class="ph-cap" x="40" y="22" width="26" height="11" rx="3"/>
    <rect class="ph-cap" x="62" y="25" width="8" height="4" rx="2"/>
    <rect class="ph-cap" x="42" y="32" width="16" height="22" rx="3"/>
    <rect class="ph-body" x="31" y="52" width="38" height="120" rx="9"/>
    ${labelSVG(34, 78, 32, 66, s)}`,
  perfume: (s) => `
    <rect class="ph-cap" x="37" y="36" width="26" height="28" rx="4"/>
    <rect class="ph-cap" x="44" y="62" width="12" height="10"/>
    <rect class="ph-body" x="20" y="70" width="60" height="100" rx="14" opacity=".94"/>
    ${labelSVG(31, 98, 38, 46, s)}`,
  tube: (s) => `
    <rect class="ph-body" x="25" y="14" width="50" height="9" rx="2"/>
    <path class="ph-body" d="M27 22h46l-9 128H36Z"/>
    <rect class="ph-cap" x="36" y="148" width="28" height="24" rx="4"/>
    ${labelSVG(35, 52, 30, 62, s)}`,
};

/** A real <img> if `image` is set, else a drawn placeholder. */
function media(item, extraClass = "") {
  if (item.image) {
    return `<div class="ph has-img ${extraClass}"><img src="${esc(item.image)}" alt="${esc(item.name)}" width="896" height="1200" loading="lazy" decoding="async" /></div>`;
  }
  // No photo yet: a drawn icon marks where a product photo still needs to be added.
  const shape = SHAPES[item.shape] || SHAPES.pump;
  return `
    <div class="ph ph-icon ${extraClass}" data-tint="${item.tint || "grey"}" role="img" aria-label="${esc(item.name)} (photo coming soon)">
      <svg viewBox="0 0 100 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${shape(item.short || "AUROVA")}</svg>
    </div>`;
}

/* =========================================================
   Categories
   ========================================================= */
function renderCategories() {
  $("#cat-track").innerHTML = CATEGORIES.map((c) => {
    const count = c.filter?.startsWith("group:")
      ? PRODUCTS.filter((p) => p.group === c.filter.slice(6)).length
      : PRODUCTS.filter((p) => p.collection === c.id).length;
    const meta = c.meta || `Products ${pad(count)}`;
    const action = c.enquire
      ? `<button class="btn btn-dark btn-sm" data-whatsapp-text="${esc(c.enquire)}">Ask us</button>`
      : `<button class="btn btn-dark btn-sm" data-explore="${c.filter}" data-label="${esc(c.name)}">Explore</button>`;
    return `
      <article class="cat-card ${c.low ? "is-low" : ""}">
        ${media(c)}
        <div class="cat-copy">
          <div>
            <h3>${esc(c.name)}</h3>
            <span class="cat-meta">${esc(meta)}</span>
          </div>
          ${action}
        </div>
        ${c.image ? "" : `<span class="photo-needed">Photo coming soon</span>`}
      </article>`;
  }).join("");
  $("#cat-count").textContent = `${pad(CATEGORIES.length)} categories`;
}

/* Category carousel: drifts slowly to the left and loops forever.
   It pauses while the visitor hovers, touches, scrolls, focuses a card or uses
   the arrows (and resumes a few seconds later), and while it is off screen.
   Visitors who prefer reduced motion get a normal, still carousel. */
const CAROUSEL_SPEED = 28; // pixels per second

function setupCarousel() {
  const track = $("#cat-track");
  const bar = $("#cat-progress");
  const originals = [...track.children];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const auto = !reduceMotion && originals.length > 1;

  if (auto) {
    // One copy of the cards after the originals makes the loop seamless.
    originals.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      $$("button, a", clone).forEach((el) => el.setAttribute("tabindex", "-1"));
      track.appendChild(clone);
    });
    track.classList.add("is-auto");
  }

  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 20;
  const step = () => originals[0].getBoundingClientRect().width + gap();
  // Width of one full set of cards = distance from the first card to its copy
  const setWidth = () => (auto ? track.children[originals.length].offsetLeft - originals[0].offsetLeft : track.scrollWidth) || 1;

  const update = () => {
    const sw = setWidth();
    const x = auto ? ((track.scrollLeft % sw) + sw) % sw : track.scrollLeft;
    bar.style.width = `${Math.min(100, (track.clientWidth / sw) * 100)}%`;
    bar.style.transform = `translateX(${(x / track.clientWidth) * 100}%)`;
  };
  window.addEventListener("resize", update);
  update();

  // ----- autoplay -----
  let pos = 0, last = 0, resumeAt = 0;
  let hovering = false, holding = false, focused = false, inView = true, userPaused = false;
  const pauseFor = (ms) => { resumeAt = Math.max(resumeAt, performance.now() + ms); };
  const isPaused = (now) => userPaused || hovering || holding || focused || !inView || now < resumeAt;

  // Pause / play button (moving content must be stoppable)
  const pauseBtn = $("#cat-pause");
  if (auto && pauseBtn) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      pauseBtn.setAttribute("aria-pressed", String(userPaused));
      pauseBtn.setAttribute("aria-label", userPaused ? "Play the moving categories" : "Pause the moving categories");
      pauseBtn.classList.toggle("is-paused", userPaused);
    });
  }

  track.addEventListener("scroll", () => {
    update();
    // A scroll we didn't make means the visitor is swiping: give them time.
    if (auto && Math.abs(track.scrollLeft - pos) > 2) pauseFor(2500);
  }, { passive: true });

  if (auto) {
    const tick = (now) => {
      const dt = Math.min(now - (last || now), 50) / 1000;
      last = now;
      if (isPaused(now)) {
        pos = track.scrollLeft; // carry on from wherever the visitor left it
      } else {
        const sw = setWidth();
        pos += CAROUSEL_SPEED * dt;
        if (pos >= sw) pos -= sw;
        if (pos < 0) pos += sw;
        track.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    track.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hovering = true; });
    track.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hovering = false; });
    track.addEventListener("pointerdown", () => { holding = true; });
    const release = () => { if (holding) { holding = false; pauseFor(2500); } };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    track.addEventListener("wheel", () => pauseFor(2500), { passive: true });
    track.addEventListener("focusin", () => { focused = true; });
    track.addEventListener("focusout", () => { focused = false; pauseFor(1500); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; }).observe(track);
    }
  }

  // ----- arrows -----
  $$("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.dir);
      if (auto) {
        pauseFor(3500);
        // Jump to the matching spot in the other copy so both arrows always have room.
        const sw = setWidth();
        if (dir < 0 && track.scrollLeft < step()) track.scrollLeft += sw;
        if (dir > 0 && track.scrollLeft >= sw) track.scrollLeft -= sw;
        pos = track.scrollLeft;
      }
      track.scrollBy({ left: step() * dir, behavior: "smooth" });
    });
  });
}

/* =========================================================
   Products
   ========================================================= */
const state = { filter: "all", filterLabel: "", query: "", visible: 0, shownBefore: 0 };

/* How many products to show at first: two full rows (three on phones). */
function batchSize() {
  const grid = $("#product-grid");
  const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 4;
  return cols * (cols <= 2 ? 3 : 2);
}
const selectedVariant = {}; // product id -> variant index

function matchesFilter(p) {
  const f = state.filter;
  if (f === "all") return true;
  if (f.startsWith("group:")) return p.group === f.slice(6);
  if (f.startsWith("col:")) return p.collection === f.slice(4);
  return true;
}

function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    matchesFilter(p) &&
    (!q || [p.name, p.type, GROUPS[p.group]].join(" ").toLowerCase().includes(q))
  );

  // Show the first batch; the rest are clustered behind the "show more" button.
  // Searching always shows every match.
  const batch = batchSize();
  if (!state.visible) state.visible = batch;
  const shown = q ? list : list.slice(0, state.visible);
  const hiddenList = list.slice(shown.length);
  const animateFrom = state.shownBefore;

  $("#product-grid").innerHTML = shown.map((p, i) => {
    const vi = selectedVariant[p.id] ?? 0;
    const v = p.variants[vi];
    const sizes = p.variants.length > 1
      ? `<div class="sizes" role="group" aria-label="Choose a size for ${esc(p.name)}">
          ${p.variants.map((x, j) => `<button class="size ${j === vi ? "is-active" : ""}" data-variant="${p.id}" data-vi="${j}" aria-pressed="${j === vi}">${esc(x.size)}</button>`).join("")}
        </div>`
      : "";
    const sub = [p.type, p.variants.length === 1 ? v.size : null].filter(Boolean).join(" · ");
    return `
    <article class="product-card ${i < animateFrom ? "no-anim" : ""}" style="animation-delay:${Math.min(Math.max(i - animateFrom, 0), 8) * 45}ms">
      <div class="product-media">
        <button class="explore-chip" data-enquire="${p.id}" aria-label="Ask about ${esc(p.name)} on WhatsApp">
          <i aria-hidden="true">↗</i> Enquire
        </button>
        <span class="group-tag">${esc(GROUPS[p.group])}</span>
        ${media(p)}
        <button class="qv-trigger" data-quickview="${p.id}" aria-label="View details of ${esc(p.name)}"></button>
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(fullName(p, v))} to cart">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="M12 11v5M9.5 13.5h5"/></svg>
        </button>
      </div>
      <div class="product-info">
        <h3><button class="qv-name" data-quickview="${p.id}">${esc(p.name)}</button><small>${esc(sub)}</small></h3>
        ${v.price != null
          ? `<span class="price">${money(v.price)}</span>`
          : `<span class="price is-request">Price on request</span>`}
      </div>
      ${sizes}
    </article>`;
  }).join("");

  $("#product-count").textContent = `${pad(list.length)} product${list.length === 1 ? "" : "s"}`;
  $("#empty-state").hidden = list.length > 0;
  renderMore(hiddenList, list.length, batch, !!q);
  state.shownBefore = shown.length;
  syncAddButtons();
}

/* The cluster: stacked thumbnails of the hidden products + a button. */
function renderMore(hiddenList, total, batch, searching) {
  const wrap = $("#more-wrap");
  if (searching || total <= batch) { wrap.innerHTML = ""; return; }

  if (!hiddenList.length) {
    wrap.innerHTML = `
      <button class="more-btn more-less" data-more="less">
        Show less
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
      </button>`;
    return;
  }

  const n = hiddenList.length;
  const showsAll = n <= batch;
  const thumbs = hiddenList.slice(0, 3).map((p) => `<span class="more-thumb">${media(p)}</span>`).join("");
  const extra = n > 3 ? `<span class="more-thumb more-count">+${n - 3}</span>` : "";
  wrap.innerHTML = `
    <button class="more-btn" data-more="${showsAll ? "all" : "next"}">
      <span class="more-stack" aria-hidden="true">${thumbs}${extra}</span>
      <span class="more-text">
        <strong>${showsAll ? `Show ${n} more product${n === 1 ? "" : "s"}` : `Show ${batch} more`}</strong>
        <small>${total - n} of ${total} shown</small>
      </span>
      <svg class="more-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    ${showsAll ? "" : `<button class="link-btn more-all" data-more="all">View all ${total} products</button>`}`;
}

function setFilter(filter, label = "") {
  state.filter = filter;
  state.visible = 0;
  state.shownBefore = 0;
  state.filterLabel = filter.startsWith("col:") ? label : "";
  $$(".chip[data-filter]").forEach((c) => {
    const on = c.dataset.filter === filter;
    c.classList.toggle("is-active", on);
    c.setAttribute("aria-pressed", String(on));
  });
  const extra = $("#filter-extra");
  extra.hidden = !state.filterLabel;
  $("span", extra).textContent = state.filterLabel;
  renderProducts();
}

/* =========================================================
   Price list (mirrors the printed Aurova price list)
   ========================================================= */
function renderPriceList() {
  $("#price-list").innerHTML = Object.entries(GROUPS).map(([gid, gname]) => `
    <div class="pl-group">
      <h3>${esc(gname)}</h3>
      <ul>
        ${PRODUCTS.filter((p) => p.group === gid).map((p) =>
          p.variants.length > 1
            ? `<li class="pl-parent"><span class="pl-name">${esc(p.name)}</span></li>
               ${p.variants.map((v, j) => `
                 <li class="pl-row pl-sub">
                   <button data-add="${p.id}" data-vi="${j}" aria-label="Add ${esc(fullName(p, v))} to cart">
                     <span class="pl-name">${esc(v.size)}</span><span class="pl-dots" aria-hidden="true"></span>
                     <span class="pl-price">${money(v.price)}</span><span class="pl-plus" aria-hidden="true">+</span>
                   </button>
                 </li>`).join("")}`
            : `<li class="pl-row">
                 <button data-add="${p.id}" data-vi="0" aria-label="Add ${esc(p.name)} to cart">
                   <span class="pl-name">${esc(p.name)}</span><span class="pl-dots" aria-hidden="true"></span>
                   <span class="pl-price">${p.variants[0].price != null ? money(p.variants[0].price) : "Ask"}</span><span class="pl-plus" aria-hidden="true">+</span>
                 </button>
               </li>`
        ).join("")}
      </ul>
    </div>`).join("");
}

/* =========================================================
   Cart: keys are "<productId>::<variantIndex>". Stored in localStorage,
   wrapped so private browsing never breaks the page.
   ========================================================= */
const keyOf = (id, vi) => `${id}::${vi}`;
const parseKey = (k) => { const [id, vi] = k.split("::"); const p = byId(id); return p && p.variants[vi] ? { p, v: p.variants[vi], vi: Number(vi) } : null; };

let cart = loadCart();

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "{}");
    return Object.fromEntries(Object.entries(raw).filter(([k, q]) => parseKey(k) && q > 0));
  } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch { /* storage unavailable */ }
}
function changeQty(key, delta) {
  cart[key] = (cart[key] || 0) + delta;
  if (cart[key] <= 0) delete cart[key];
  saveCart();
  renderCart();
}
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartLines = () => Object.entries(cart).map(([k, qty]) => ({ key: k, qty, ...parseKey(k) }));
const cartSubtotal = () => cartLines().reduce((s, l) => s + (l.v.price || 0) * l.qty, 0);

function syncAddButtons() {
  $$("#product-grid [data-add], .hero-product-add").forEach((b) => {
    const vi = selectedVariant[b.dataset.add] ?? 0;
    b.classList.toggle("is-added", !!cart[keyOf(b.dataset.add, vi)]);
  });
}

function renderCart() {
  const lines = cartLines();
  const count = cartCount();
  const badge = $("#cart-count");
  const prev = Number(badge.textContent);
  badge.textContent = count;
  badge.hidden = count === 0;
  if (count > prev) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }

  $("#cart-items").innerHTML = lines.map(({ key, qty, p, v }) => `
    <li class="cart-item">
      ${media(p)}
      <div>
        <h3>${esc(p.name)}</h3>
        <small>${esc([v.size, v.price != null ? money(v.price) : "Price on request"].filter(Boolean).join(" · "))}</small>
        <div class="qty" aria-label="Quantity">
          <button data-qty="${key}" data-d="-1" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button data-qty="${key}" data-d="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div>
        <button class="remove" data-remove="${key}">Remove</button>
        ${v.price != null ? `<div class="line-price">${money(v.price * qty)}</div>` : ""}
      </div>
    </li>`).join("");

  const hasUnpriced = lines.some((l) => l.v.price == null);
  $("#cart-subtotal").textContent = money(cartSubtotal());
  $("#cart-note").textContent = hasUnpriced
    ? "Some items are priced on request. We'll confirm your total and delivery charges on WhatsApp."
    : "Delivery charges depend on your location and are confirmed on WhatsApp.";

  $("#cart-empty").hidden = lines.length > 0;
  $("#cart-foot").hidden = lines.length === 0;
  $("#cart-items").hidden = lines.length === 0;
  syncAddButtons();
}

/* Product details window (a native <dialog>) */
let qvId = null, qvVi = 0;
const WA_ICON = `<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="wa-bubble" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Z"/><path class="wa-phone" d="M9 7.3c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.6.7.5 0 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4l-.4-.3-2-1c-.3-.1-.5-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.5-.5.3-.5v-.5L9 7.3Z"/></svg>`;

function openQuickView(id) {
  if (!byId(id)) return;
  qvId = id;
  qvVi = selectedVariant[id] ?? 0;
  renderQuickView();
  const dlg = $("#quickview");
  if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); }
  $("#qv-name").focus(); // announce the product name instead of ringing the close button
}

function renderQuickView() {
  const p = byId(qvId), v = p.variants[qvVi], d = DETAILS[p.id] || {};
  const about = d.about || GENERIC_ABOUT[p.group] || "";
  const sizes = p.variants.length > 1
    ? `<div class="qv-sizes" role="group" aria-label="Choose a size">${p.variants.map((x, j) =>
        `<button class="size ${j === qvVi ? "is-active" : ""}" data-qv-size="${j}" aria-pressed="${j === qvVi}">${esc(x.size)} · ${money(x.price)}</button>`).join("")}</div>`
    : "";
  $("#qv-body").innerHTML = `
    <div class="qv-media">${media(p).replace('loading="lazy"', 'loading="eager"')}</div>
    <div class="qv-info">
      <span class="qv-group">${esc(GROUPS[p.group])}</span>
      <h2 id="qv-name" tabindex="-1">${esc(p.name)}</h2>
      <p class="qv-sub">${esc([p.type, v.size].filter(Boolean).join(" · "))}</p>
      <p class="qv-price">${v.price != null ? money(v.price) : "Price on request"}</p>
      ${d.benefits ? `<ul class="qv-benefits">${d.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
      ${about ? `<p class="qv-about">${esc(about)}</p>` : ""}
      ${d.ingredients ? `<p class="qv-line"><strong>Infused with:</strong> ${esc(d.ingredients)}</p>` : ""}
      ${d.use ? `<p class="qv-line"><strong>How to use:</strong> ${esc(d.use)}</p>` : ""}
      ${sizes}
      <div class="qv-actions">
        <button class="btn btn-dark" data-add="${p.id}" data-vi="${qvVi}">Add to cart · ${v.price != null ? money(v.price) : "Ask"}</button>
        <button class="btn btn-ghost btn-wa" data-enquire="${p.id}">${WA_ICON} Ask on WhatsApp</button>
      </div>
      <p class="qv-note">Delivery charge depends on your location and is confirmed on WhatsApp.</p>
    </div>`;
}

/* Product data for search engines (generated from PRODUCTS so it never goes out of date) */
function addProductSchema() {
  const base = location.href.split("#")[0].replace(/[^/]*$/, "");
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Aurova Venture products",
    itemListElement: PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        brand: { "@type": "Brand", name: "Aurova Venture" },
        category: GROUPS[p.group],
        description: (DETAILS[p.id] && DETAILS[p.id].about) || GENERIC_ABOUT[p.group],
        ...(p.image ? { image: base + p.image } : {}),
        offers: p.variants.filter((v) => v.price != null).map((v) => ({
          "@type": "Offer", priceCurrency: "NGN", price: v.price, ...(v.size ? { name: v.size } : {}),
        })),
      },
    })),
  };
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(list);
  document.head.appendChild(s);
}

/* Photo viewer for customer results (a native <dialog>) */
function openLightbox(src, alt = "") {
  const dlg = $("#lightbox");
  const img = $("#lightbox-img");
  img.src = src;
  img.alt = alt;
  if (typeof dlg.showModal === "function") dlg.showModal();
  else window.open(src, "_blank", "noopener"); // very old browsers
}

function openCart() {
  const drawer = $("#cart"), overlay = $("#overlay");
  $("#toast").classList.remove("is-visible"); // don't cover the checkout button
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("is-open"));
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#cart-close").focus();
}
function closeCart() {
  const drawer = $("#cart"), overlay = $("#overlay");
  overlay.classList.remove("is-open");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => { overlay.hidden = true; }, 300);
}

function orderMessage() {
  const lines = cartLines().map(({ qty, p, v }) =>
    `• ${qty} × ${fullName(p, v)}: ${v.price != null ? money(v.price * qty) : "price on request"}`);
  const subtotal = cartSubtotal();
  return [
    "Hello Aurova Venture, I'd like to place an order:",
    "",
    ...lines,
    "",
    subtotal ? `Subtotal: ${money(subtotal)}` : null,
    "Please confirm availability and the delivery charge to my location.",
  ].filter((l) => l !== null).join("\n");
}

/* =========================================================
   WhatsApp
   ========================================================= */
function copyText(text) {
  // Synchronous copy first: it runs before the WhatsApp tab takes focus.
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (ok) return true;
  } catch { /* fall through */ }
  try { navigator.clipboard.writeText(text); return true; } catch { return false; }
}

function openWhatsApp(text) {
  const num = CONFIG.whatsappNumber.replace(/\D/g, "");
  if (text && num) {
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    return;
  }
  if (text) {
    const copied = copyText(text);
    toast(copied
      ? "Your message is copied. Paste it into the WhatsApp chat."
      : "Opening WhatsApp. Please type the products you'd like.", 5000);
  }
  window.open(CONFIG.whatsappLink, "_blank", "noopener");
}

/* =========================================================
   Header, nav, reveal
   ========================================================= */
function setupHeader() {
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const btn = $("#menu-btn"), nav = $("#main-nav");
  const setMenu = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !btn.contains(e.target)) setMenu(false);
  });

  const links = $$("a", nav);
  const sections = ["#top", "#shop", "#results", "#prices", "#about", "#contact"].map((id) => [id, id === "#top" ? $(".hero") : $(id)]);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const pair = sections.find(([, el]) => el === en.target);
        if (pair) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === pair[0]));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(([, el]) => el && io.observe(el));
  }
}

function setupReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach((e) => io.observe(e));
}

/* =========================================================
   Events
   ========================================================= */
function bindEvents() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    const d = t.dataset;

    // Inside the product window: close it first so the toast / WhatsApp message is visible
    const qv = $("#quickview");
    if (qv.open && qv.contains(t) && (d.add || d.enquire)) qv.close();

    if (d.quickview) {
      openQuickView(d.quickview);
    } else if (d.qvSize != null) {
      qvVi = Number(d.qvSize);
      selectedVariant[qvId] = qvVi; // keep the product card's size in step
      renderQuickView();
      renderProducts();
    } else if (d.lightbox) {
      openLightbox(d.lightbox, d.alt);
    } else if (d.add) {
      const p = byId(d.add);
      const vi = d.vi != null ? Number(d.vi) : (selectedVariant[p.id] ?? 0);
      changeQty(keyOf(p.id, vi), 1);
      toast(`${fullName(p, p.variants[vi])} added to cart`);
    } else if (d.variant) {
      selectedVariant[d.variant] = Number(d.vi);
      renderProducts();
    } else if (d.more) {
      const batch = batchSize();
      if (d.more === "next") state.visible += batch;
      else if (d.more === "all") state.visible = PRODUCTS.length;
      else if (d.more === "less") {
        state.visible = batch;
        state.shownBefore = batch;
        $("#shop").scrollIntoView({ behavior: "smooth" });
      }
      renderProducts();
    } else if (d.enquire) {
      const p = byId(d.enquire);
      const v = p.variants[selectedVariant[p.id] ?? 0];
      openWhatsApp(`Hello Aurova Venture, I'd like to know more about ${fullName(p, v)}.`);
    } else if (d.qty) {
      changeQty(d.qty, Number(d.d));
    } else if (d.remove) {
      delete cart[d.remove];
      saveCart();
      renderCart();
    } else if (d.filter) {
      setFilter(d.filter);
    } else if (d.clearFilter != null) {
      setFilter("all");
    } else if (d.explore) {
      setFilter(d.explore, d.label);
      $("#shop").scrollIntoView({ behavior: "smooth" });
    } else if (d.whatsappGeneral != null) {
      openWhatsApp();
    } else if (d.whatsappText) {
      openWhatsApp(d.whatsappText);
    } else if (d.closeCart != null) {
      closeCart();
    }
  });

  // Photo viewer: close button, click on the dark backdrop, or Escape (built into <dialog>)
  const lightbox = $("#lightbox");
  $("#lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });

  // Product window: close button or click on the backdrop (Escape is built in)
  const qv = $("#quickview");
  $("#qv-close").addEventListener("click", () => qv.close());
  qv.addEventListener("click", (e) => { if (e.target === qv) qv.close(); });

  $("#cart-open").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#cart").classList.contains("is-open")) closeCart(); });

  $("#checkout").addEventListener("click", () => { if (cartCount()) openWhatsApp(orderMessage()); });
  $("#cart-clear").addEventListener("click", () => { cart = {}; saveCart(); renderCart(); });

  const search = $("#search");
  search.addEventListener("input", () => { state.query = search.value; renderProducts(); });
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); $("#shop").scrollIntoView({ behavior: "smooth" }); }
  });

  // Newsletter: no backend yet, so it opens an email to the business.
  $("#newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#nl-email").value.trim();
    const subject = encodeURIComponent("Newsletter sign-up");
    const body = encodeURIComponent(`Hello Aurova Venture,\n\nPlease add ${email} to your newsletter.\n\nThank you!`);
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    toast("Opening your email app to confirm your sign-up…");
    e.target.reset();
  });
}

/* =========================================================
   Init
   ========================================================= */
renderCategories();
renderProducts();
renderPriceList();
renderCart();
setupCarousel();
setupHeader();
setupReveal();
bindEvents();
addProductSchema();
$("#year").textContent = new Date().getFullYear();
