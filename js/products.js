// Builds the product cards on the Home and Shop pages.

function createCard(product) {
  const card = document.createElement("article");
  card.className = "card product";
  card.innerHTML = `
    <a href="product.html?id=${product.id}">
      <img src="images/${product.id}.webp" alt="${product.alt}" width="600" height="600">
    </a>
    <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
    <p class="price">${product.price} EGP</p>
    <button type="button" class="button">Add to cart</button>
  `;
  const button = card.querySelector("button");
  button.addEventListener("click", function () {
    addToCart(product.id, 1);
    button.textContent = "Added ✓";
    setTimeout(function () { button.textContent = "Add to cart"; }, 1200);
  });
  return card;
}

/* Home page: first four products */
const featured = document.getElementById("featured");
if (featured) {
  PRODUCTS.slice(0, 4).forEach(function (product) {
    featured.appendChild(createCard(product));
  });
}

/* Shop page: live search, category filter and sorting */
const list = document.getElementById("product-list");
if (list) {
  const search = document.getElementById("search");
  const category = document.getElementById("category");
  const sort = document.getElementById("sort");
  const count = document.getElementById("result-count");

  function showProducts() {
    const text = search.value.trim().toLowerCase();
    const results = PRODUCTS.filter(function (product) {
      const matchesText = product.name.toLowerCase().includes(text);
      const matchesCategory = category.value === "all" || product.category === category.value;
      return matchesText && matchesCategory;
    });

    if (sort.value === "low") results.sort((a, b) => a.price - b.price);
    if (sort.value === "high") results.sort((a, b) => b.price - a.price);

    list.innerHTML = "";
    results.forEach(function (product) {
      list.appendChild(createCard(product));
    });
    count.textContent = results.length === 0
      ? "No products match your search."
      : "Showing " + results.length + " of " + PRODUCTS.length + " products";
  }

  search.addEventListener("input", showProducts);
  category.addEventListener("change", showProducts);
  sort.addEventListener("change", showProducts);
  showProducts();
}
