// Product details page. The address looks like product.html?id=lamp

const id = new URLSearchParams(window.location.search).get("id");
// If the id is missing or wrong, show the first product
const product = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];

document.title = product.name + " | Desk & Bloom";
document.querySelector('meta[name="description"]').content = product.description;

const image = document.getElementById("p-image");
image.src = "images/" + product.id + ".webp";
image.alt = product.alt;
document.getElementById("p-name").textContent = product.name;
document.getElementById("p-category").textContent = product.category;
document.getElementById("p-price").textContent = product.price + " EGP";
document.getElementById("p-desc").textContent = product.description;
document.getElementById("p-spec").textContent = product.specs;

/* Quantity counter (from 1 to 10) */
let quantity = 1;
const output = document.getElementById("qty");

document.getElementById("minus").addEventListener("click", function () {
  if (quantity > 1) quantity--;
  output.textContent = quantity;
});

document.getElementById("plus").addEventListener("click", function () {
  if (quantity < 10) quantity++;
  output.textContent = quantity;
});

const addButton = document.getElementById("add-detail");
addButton.addEventListener("click", function () {
  addToCart(product.id, quantity);
  addButton.textContent = "Added ✓";
  setTimeout(function () { addButton.textContent = "Add to cart"; }, 1200);
});

/* Tabs */
const tabs = document.querySelectorAll('[role="tab"]');
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tabs.forEach(function (other) {
      const selected = other === tab;
      other.setAttribute("aria-selected", selected);
      document.getElementById(other.getAttribute("aria-controls")).hidden = !selected;
    });
  });
});
