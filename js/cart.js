// Cart page: shows the saved items and the totals.

const items = document.getElementById("cart-items");
const summary = document.getElementById("summary");

function showCart() {
  const cart = getCart();
  const inCart = PRODUCTS.filter((product) => cart[product.id] > 0);
  items.innerHTML = "";
  summary.hidden = inCart.length === 0;

  if (inCart.length === 0) {
    items.innerHTML = '<p>Your cart is empty. <a href="products.html">Browse the shop</a>.</p>';
  }

  inCart.forEach(function (product) {
    const quantity = cart[product.id];
    const row = document.createElement("div");
    row.className = "card cart-row";
    row.innerHTML = `
      <img src="images/${product.id}.webp" alt="${product.alt}" width="80" height="80">
      <span class="name">${product.name}</span>
      <span class="quantity">
        <button type="button" data-change="-1" aria-label="Decrease ${product.name}">&minus;</button>
        <span>${quantity}</span>
        <button type="button" data-change="1" aria-label="Increase ${product.name}">+</button>
      </span>
      <span class="price">${product.price * quantity} EGP</span>
      <button type="button" data-remove>Remove</button>
    `;
    row.querySelectorAll("[data-change]").forEach(function (button) {
      button.addEventListener("click", function () {
        setQuantity(product.id, quantity + Number(button.dataset.change));
        showCart();
      });
    });
    row.querySelector("[data-remove]").addEventListener("click", function () {
      setQuantity(product.id, 0);
      showCart();
    });
    items.appendChild(row);
  });

  const totals = cartTotals();
  document.getElementById("subtotal").textContent = totals.subtotal + " EGP";
  document.getElementById("delivery").textContent = totals.delivery === 0 ? "Free" : totals.delivery + " EGP";
  document.getElementById("total").textContent = totals.total + " EGP";
}

showCart();
