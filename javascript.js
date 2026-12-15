// TechMtaani storefront logic. Each row: id, name, category, price, rating, reviews, badge, colors, sizes, description
const PRODUCTS = [
  [1,"EduBook 11","Laptops",18000,0,0,"Refurbished",["#0f172a"],["4GB / 128GB SSD"],"11-inch starter laptop for notes and browsing.","💻","https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=75"],
  [2,"ProBook 14","Laptops",32000,0,0,"Refurbished",["#0f172a"],["8GB / 256GB SSD"],"Core i5 business laptop, checked and cleaned.","💻","https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=75"],
  [3,"AirLite 14","Laptops",55000,0,0,"New",["#0f172a"],["8GB / 256GB SSD","16GB / 512GB SSD"],"Slim everyday laptop for study and work.","💻","https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=75"],
  [4,"WorkMate 15","Laptops",68000,0,0,"New",["#0f172a"],["16GB / 512GB SSD"],"15-inch screen and numeric keypad for office work.","💻","https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=75"],
  [5,"SlimBook Air 13","Laptops",95000,0,0,"New",["#0f172a"],["16GB / 512GB SSD"],"Light premium laptop with long battery life.","💻","https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=75"],
  [6,"Titan G15","Laptops",125000,0,0,"New",["#0f172a"],["16GB / 1TB SSD"],"Dedicated graphics for design and gaming.","💻","https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=75"],
  [7,"65W USB-C Charger","Chargers",2500,0,0,"",["#0f172a"],["USB-C"],"For laptops that charge over USB-C. Check your wattage.","🔌","https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=75"],
  [8,"HP Compatible Charger","Chargers",1800,0,0,"",["#0f172a"],["Blue tip 65W","Big pin 65W"],"Replacement charger. Match the pin and wattage.","🔌","https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=600&q=75"],
  [9,"Dell Compatible Charger","Chargers",2000,0,0,"",["#0f172a"],["Small pin 65W","Big pin 90W"],"Replacement charger. Match the pin and wattage.","🔌","https://images.unsplash.com/photo-1591290619762-c588e1f9a5b0?w=600&q=75"],
  [10,"Campus Backpack","Laptop Bags",2200,0,0,"",["#0f172a"],["Up to 15.6 inch"],"Padded backpack with room for books.","🎒","https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=75"],
  [11,"Urban Backpack","Laptop Bags",3500,0,0,"",["#0f172a"],["Up to 15.6 inch"],"Water-resistant backpack for commuting.","🎒","https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=75"],
  [12,"Travel Backpack","Laptop Bags",4500,0,0,"",["#0f172a"],["Up to 17 inch"],"Large backpack for bigger laptops.","🎒","https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=75"],
  [13,"Mechanical Keyboard","Accessories",7000,0,0,"",["#0f172a"],["Tactile","Linear"],"Compact keyboard with swappable switches.","⌨️","https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=75"],
  [14,"Wireless Mouse","Accessories",1500,0,0,"",["#0f172a"],["Standard"],"Quiet, comfortable everyday mouse.","🖱️","https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=75"],
  [15,"Wireless Earbuds","Accessories",3500,0,0,"",["#0f172a"],["Standard"],"Compact earbuds with a charging case.","🎧","https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=75"],
  [16,"Studio Headphones","Accessories",9500,0,0,"",["#0f172a"],["Standard"],"Noise cancelling headphones.","🎧","https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=75"]
].map(([id,name,category,price,rating,reviews,badge,colors,sizes,description,icon,photo]) => ({id,name,category,price,rating,reviews,badge,colors,sizes,description,icon,photo}));

const $ = id => document.getElementById(id);
const money = n => "KSh " + Math.round(n).toLocaleString("en-KE");
const find = id => PRODUCTS.find(p => p.id === id);
let cart = [];
try { cart = JSON.parse(localStorage.getItem("techmtaani_cart")) || []; } catch (e) {}
let category = "All", discount = 0, current, color, size, qty;

// Shows the online photo, or the icon if it fails to load
const art = p => `<div class="relative w-full h-full min-h-[240px] bg-slate-100 flex items-center justify-center text-8xl">${p.icon}<img src="${p.photo}" alt="${p.name}" class="absolute inset-0 w-full h-full object-cover" onerror="this.remove()"></div>`;

function renderProducts() {
  const q = $("search-input").value.toLowerCase().trim();
  const sort = $("sort-select").value;
  const list = PRODUCTS.filter(p => (category === "All" || p.category === category) && (p.name + p.category + p.description).toLowerCase().includes(q));
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  $("product-count").textContent = q ? `Results for "${q}"` : category === "All" ? "All products" : category;
  $("empty-state").classList.toggle("hidden", list.length > 0);
  $("clear-search").classList.toggle("hidden", !q);
  $("product-grid").innerHTML = list.map(p => `
    <article class="bg-white border rounded-2xl overflow-hidden">
      <div class="aspect-square cursor-pointer" onclick="openProductModal(${p.id})">${art(p)}</div>
      <div class="p-4">
        <p class="text-xs text-slate-500">${p.category} · ${p.badge ? "· " + p.badge : ""}</p>
        <h3 class="font-semibold cursor-pointer" onclick="openProductModal(${p.id})">${p.name}</h3>
        <div class="flex justify-between items-center mt-2">
          <strong>${money(p.price)}</strong>
          <button class="bg-slate-900 text-white text-xs rounded-full px-3 py-2" onclick="quickAddToCart(${p.id})">+ Add to Cart</button>
        </div>
      </div>
    </article>`).join("");
}

function openProductModal(id) {
  current = find(id); color = current.colors[0]; size = current.sizes[0]; qty = 1;
  $("modal-category").textContent = current.category;
  $("modal-title").textContent = current.name;
  $("modal-price").textContent = money(current.price);
  $("modal-rating").textContent = current.badge;
  $("modal-description").textContent = current.description;
  renderOptions();
  $("product-modal").classList.remove("hidden");
}
function renderOptions() {
  $("modal-qty").textContent = qty;
  $("modal-image-container").innerHTML = art(current);
  $("modal-colors").innerHTML = current.colors.map(c => `<button aria-label="Colour ${c}" class="w-8 h-8 rounded-full border-2 ${c === color ? "border-indigo-600" : "border-slate-200"}" style="background:${c}" onclick="color='${c}';renderOptions()"></button>`).join("");
  $("modal-sizes").innerHTML = current.sizes.map(s => `<button class="border rounded-lg px-3 py-2 text-xs ${s === size ? "bg-slate-900 text-white" : ""}" onclick="size='${s}';renderOptions()">${s}</button>`).join("");
}
function changeModalQty(d) { qty = Math.max(1, qty + d); $("modal-qty").textContent = qty; }
function closeProductModal() { $("product-modal").classList.add("hidden"); }

function addToCart(p, c, s, n) {
  const key = `${p.id}-${c}-${s}`;
  const item = cart.find(i => i.key === key);
  if (item) item.quantity += n;
  else cart.push({ key, name: p.name, price: p.price, color: c, size: s, quantity: n });
  renderCart(); notify(`${p.name} added to cart`);
}
// Short message so the customer can keep shopping
let toastTimer;
function notify(text) {
  $("toast").textContent = text;
  $("toast").classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.add("hidden"), 2000);
}
function quickAddToCart(id) { const p = find(id); addToCart(p, p.colors[0], p.sizes[0], 1); }
function addModalProductToCart() { closeProductModal(); addToCart(current, color, size, qty); }
function updateQty(i, d) {
  cart[i].quantity += d;
  if (cart[i].quantity <= 0) cart.splice(i, 1);
  renderCart();
}

function renderCart() {
  try { localStorage.setItem("techmtaani_cart", JSON.stringify(cart)); } catch (e) {}
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const sub = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const ship = sub === 0 || sub >= 10000 ? 0 : 300;
  $("cart-badge").textContent = count;
  $("cart-badge").classList.toggle("hidden", !count);
  $("cart-items").innerHTML = cart.length ? cart.map((i, n) => `
    <div class="flex justify-between py-3 border-b text-sm">
      <div><strong>${i.name}</strong><p class="text-slate-500">${i.size} <span class="inline-block w-3 h-3 rounded-full" style="background:${i.color}"></span></p><p>${money(i.price * i.quantity)}</p></div>
      <div class="flex items-center gap-2"><button onclick="updateQty(${n},-1)" aria-label="Less">−</button>${i.quantity}<button onclick="updateQty(${n},1)" aria-label="More">+</button><button class="text-rose-600" onclick="updateQty(${n},-${i.quantity})">Remove</button></div>
    </div>`).join("") : '<p class="text-center text-slate-400 py-12">Your cart is empty.</p>';
  $("shipping-progress-bar").style.width = Math.min(100, sub / 100) + "%";
  $("shipping-message").textContent = sub >= 10000 ? "You've unlocked free delivery!" : `Add ${money(10000 - sub)} more for free delivery`;
  $("cart-subtotal").textContent = money(sub);
  $("cart-shipping").textContent = ship ? money(ship) : "FREE";
  $("discount-row").classList.toggle("hidden", !(discount && sub));
  $("cart-discount").textContent = "-" + money(sub * discount);
  $("cart-total").textContent = money(sub * (1 - discount) + ship);
}
function applyPromoCode() {
  const ok = $("promo-input").value.trim().toUpperCase() === "SAVE10";
  if (ok) discount = 0.1;
  $("promo-feedback").classList.remove("hidden");
  $("promo-feedback").textContent = ok ? "SAVE10 applied (10% off)" : "Invalid code. Try SAVE10.";
  renderCart();
}
function openCartDrawer() { $("cart-overlay").classList.remove("hidden"); $("cart-drawer").classList.remove("translate-x-full"); }
function closeCartDrawer() { $("cart-overlay").classList.add("hidden"); $("cart-drawer").classList.add("translate-x-full"); }
function closeCheckoutModal() { $("checkout-modal").classList.add("hidden"); }

document.querySelectorAll(".category-btn").forEach(btn => btn.addEventListener("click", () => {
  category = btn.dataset.category;
  document.querySelectorAll(".category-btn").forEach(b => {
    b.classList.toggle("bg-slate-900", b === btn);
    b.classList.toggle("text-white", b === btn);
  });
  renderProducts();
}));
// Bring the results into view, since they sit below the banner and finder
const showResults = () => $("product-count").scrollIntoView({ behavior: "smooth", block: "start" });
$("search-input").addEventListener("input", () => { renderProducts(); if ($("search-input").value.trim()) showResults(); });
$("search-input").addEventListener("keydown", e => { if (e.key === "Enter") showResults(); });
$("clear-search").addEventListener("click", () => { $("search-input").value = ""; renderProducts(); });
$("sort-select").addEventListener("change", renderProducts);
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProductModal(); closeCartDrawer(); closeCheckoutModal(); } });
renderProducts();
renderCart();

// Find My Laptop: laptops suited to each use, best first, then extras
const LAPTOPS = { study: [3, 2, 1], work: [5, 4, 3, 2], power: [6, 5] };
const EXTRAS = [10, 14, 15];
let picks = [];
$("finder-form").addEventListener("submit", e => {
  e.preventDefault();
  let left = Number($("finder-budget").value);
  const options = LAPTOPS[$("finder-use").value].map(find);
  const laptop = options.find(p => p.price <= left);
  picks = laptop ? [laptop, ...EXTRAS.map(find)].filter(p => p.price <= left && (left -= p.price) >= 0) : [];
  $("finder-result").innerHTML = laptop
    ? picks.map(p => `<p class="flex items-center gap-3 mb-2 max-w-sm mx-auto text-left"><img src="${p.photo}" alt="" class="w-12 h-12 rounded-lg object-cover" onerror="this.remove()"><span>${p.name}${p.badge ? " (" + p.badge + ")" : ""}: <strong>${money(p.price)}</strong></span></p>`).join("") +
      `<p class="my-2">You keep ${money(left)}.</p><button class="bg-slate-900 text-white rounded-full px-5 py-2" onclick="addPicks()">Add all to Cart</button>`
    : `<p>Laptops for this use start at ${money(Math.min(...options.map(p => p.price)))}.</p>`;
});
function addPicks() { picks.forEach(p => addToCart(p, p.colors[0], p.sizes[0], 1)); }

// Hero shortcuts: fill in Find My Laptop, run it and show the result
function heroFind(use, budget) {
  $("finder-use").value = use;
  $("finder-budget").value = budget;
  $("finder-form").requestSubmit();
  $("finder-form").parentElement.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Header category links use the same filter as the buttons above the products
function goCategory(name) {
  document.querySelector(`.category-btn[data-category="${name}"]`).click();
  showResults();
}

// No server yet, so the contact form hands the message to the customer's email app
function sendMessage(e) {
  e.preventDefault();
  const subject = encodeURIComponent($("c-topic").value);
  const body = encodeURIComponent(`${$("c-message").value}\n\nFrom: ${$("c-name").value}`);
  location.href = `mailto:hello@techmtaani.example?subject=${subject}&body=${body}`;
}

// Accounts and checkout. DEMO ONLY: accounts live in this browser and no money is taken.
// A real shop needs a server for accounts, orders and payments.
const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch (e) { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let user = load("techmtaani_session", null), registering = true, checkingOut = false, wantsOrders = false, order;
const openModal = id => $(id).classList.remove("hidden");
const closeModal = id => $(id).classList.add("hidden");

function showUser() { $("account-btn").textContent = user ? `Sign out (${user.name.split(" ")[0]})` : "Sign in"; }
function showAccountForm(isNew) {
  registering = isNew;
  $("account-title").textContent = isNew ? "Create your account" : "Sign in";
  $("account-submit").textContent = isNew ? "Create account" : "Sign in";
  $("account-switch").textContent = isNew ? "I already have an account" : "Create a new account";
  $("name-field").classList.toggle("hidden", !isNew);
  $("a-name").required = isNew;
  $("account-error").textContent = "";
}
function openAccount() {
  if (user) { user = null; save("techmtaani_session", null); showUser(); notify("Signed out"); return; }
  checkingOut = false; wantsOrders = false; showAccountForm(false); openModal("account-modal");
}
async function hash(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}
async function submitAccount(e) {
  e.preventDefault();
  const email = $("a-email").value.trim().toLowerCase();
  const accounts = load("techmtaani_accounts", {});
  const password = await hash(email + $("a-password").value);
  if (registering) {
    if (accounts[email]) return ($("account-error").textContent = "That email already has an account. Sign in instead.");
    accounts[email] = { name: $("a-name").value.trim(), password };
    save("techmtaani_accounts", accounts);
  } else if (!accounts[email] || accounts[email].password !== password) {
    return ($("account-error").textContent = "Wrong email or password.");
  }
  user = { email, name: accounts[email].name };
  save("techmtaani_session", user);
  $("a-password").value = "";
  closeModal("account-modal"); showUser();
  if (checkingOut) openPayment();
  if (wantsOrders) showOrders();
}

function handleCheckout() {
  if (!cart.length) return;
  closeCartDrawer();
  if (user) return openPayment();
  checkingOut = true; wantsOrders = false; showAccountForm(true); openModal("account-modal");
}
function showPayNote() {
  $("pay-note").textContent = {
    "M-Pesa": "In the live shop, a payment request will be sent to this phone. Never share your M-Pesa PIN.",
    "Card": "In the live shop, you will enter card details on a payment provider's secure page.",
    "Cash on delivery": "Pay when your order arrives."
  }[$("p-method").value];
}
function openPayment() { $("pay-total").textContent = $("cart-total").textContent; showPayNote(); openModal("pay-modal"); }
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal("account-modal"); closeModal("pay-modal"); closeModal("step-modal"); } });
showUser();

// One window for the review, test payment and order history steps
function showStep(title, body, actions) {
  $("step-title").textContent = title;
  $("step-body").textContent = body;
  $("step-actions").replaceChildren(...actions.map(([label, run, plain]) => {
    const b = document.createElement("button");
    b.textContent = label; b.onclick = run;
    if (plain) b.className = "plain underline";
    return b;
  }));
  openModal("step-modal");
}
function reviewOrder(e) {
  e.preventDefault();
  if (!user || !cart.length) return;
  order = {
    items: cart.map(i => `${i.quantity} x ${i.name} (${i.size}): ${money(i.price * i.quantity)}`).join("\n"),
    address: $("p-address").value, phone: $("p-phone").value, method: $("p-method").value,
    total: $("cart-total").textContent
  };
  const discountLine = discount ? `\nDiscount: ${$("cart-discount").textContent}` : "";
  closeModal("pay-modal");
  showStep("Review your order",
    `${order.items}\n\nSubtotal: ${$("cart-subtotal").textContent}\nDelivery: ${$("cart-shipping").textContent}${discountLine}\nTotal: ${order.total}\n\nDeliver to: ${order.address}\nPhone: ${order.phone}\nPayment: ${order.method}`,
    [["Confirm order", payStep], ["Edit details", () => { closeModal("step-modal"); openModal("pay-modal"); }, true]]);
}
function payStep() {
  if (order.method === "Cash on delivery") return finishOrder();
  const mpesa = order.method === "M-Pesa";
  showStep(`${order.method} test payment`,
    `${mpesa ? `A real shop would now send a payment request to ${order.phone}.` : "A real shop would now open the payment provider's secure card page."}\n\nAmount: ${order.total}\nThis is a test. No money moves.`,
    [["Simulate successful payment", finishOrder],
     ["Simulate failed payment", () => showStep("Payment failed", "Your cart is safe. You can try again.", [["Try again", payStep], ["Back to shop", () => closeModal("step-modal"), true]])],
     ["Cancel", () => closeModal("step-modal"), true]]);
}
function finishOrder() {
  if (!user || !cart.length) return;
  order.number = "TM-" + Math.floor(100000 + Math.random() * 900000);
  order.email = user.email;
  order.time = Date.now();
  save("techmtaani_orders", [order, ...load("techmtaani_orders", [])]);
  $("order-number").textContent = order.number;
  $("order-summary").textContent = `${order.method}, ${order.total}. Test order: nothing has been charged or sent. Track it under My orders.`;
  cart = []; discount = 0; renderCart(); closeModal("step-modal"); openModal("checkout-modal");
}
function showOrders() {
  if (!user) { checkingOut = false; wantsOrders = true; showAccountForm(false); openModal("account-modal"); return; }
  wantsOrders = false;
  const stages = ["Confirmed", "Packed", "On the way", "Delivered"];
  const mine = load("techmtaani_orders", []).filter(o => o.email === user.email);
  const text = mine.map(o => `${o.number}: ${stages[Math.min(3, Math.floor((Date.now() - o.time) / 60000))]}\n${o.items}\nTotal: ${o.total}, ${o.method}`).join("\n\n");
  showStep("My orders", text ? `${text}\n\nDemo tracking: the status moves on every minute. Reopen to refresh.` : "You have no orders yet.", [["Close", () => closeModal("step-modal")]]);
}
