// Code shared by every page: storage, cart, menu and dark mode.

// localStorage can be blocked by the browser, so we use try/catch
function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch (error) {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // The site still works, it just will not remember the value
  }
}

/* ===== Cart: an object such as { notebook: 2, pens: 1 } ===== */
function getCart() {
  return load("cart", {});
}

function setQuantity(id, quantity) {
  const cart = getCart();
  if (quantity > 0) {
    cart[id] = quantity;
  } else {
    delete cart[id];
  }
  save("cart", cart);
  updateCartCount();
}

function addToCart(id, quantity) {
  setQuantity(id, (getCart()[id] || 0) + quantity);
}

function cartTotals() {
  const cart = getCart();
  let count = 0;
  let subtotal = 0;
  PRODUCTS.forEach(function (product) {
    const quantity = cart[product.id] || 0;
    count += quantity;
    subtotal += quantity * product.price;
  });
  const delivery = subtotal === 0 || subtotal >= 500 ? 0 : 50;
  return { count: count, subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

function updateCartCount() {
  document.querySelector("[data-cart-count]").textContent = cartTotals().count;
}

/* ===== Mobile menu ===== */
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

/* ===== Dark mode ===== */
const themeButton = document.getElementById("theme-toggle");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", isDark);
}

themeButton.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  save("dark", isDark);
});

setTheme(load("dark", false));
updateCartCount();

/* ===== FAQ accordion (About page) ===== */
document.querySelectorAll(".faq-question").forEach(function (button) {
  button.addEventListener("click", function () {
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", !isOpen);
    answer.hidden = isOpen;
  });
});

/* ===== Animated counters (Home page) ===== */
document.querySelectorAll("[data-counter]").forEach(function (element) {
  const target = Number(element.dataset.counter);
  let current = 0;
  element.textContent = current;
  const timer = setInterval(function () {
    current++;
    element.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 80);
});
