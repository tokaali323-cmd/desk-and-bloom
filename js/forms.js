// Validation for the Contact and Checkout forms.

const form = document.querySelector("form");
const success = document.getElementById("success");
const isCheckout = form.id === "checkout-form";

// Show the order total on the checkout page
if (isCheckout) {
  document.getElementById("total").textContent = cartTotals().total + " EGP";
}

// Returns an error message, or an empty string if the value is correct
function getError(field) {
  const value = field.value.trim();

  if (value === "") return "This field is required.";
  if (field.id === "name" && value.length < 3) return "Enter at least 3 characters.";
  if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return "Enter a valid email, like name@example.com.";
  }
  // Egyptian mobile: 11 digits starting with 010, 011, 012 or 015
  if (field.id === "phone" && !/^01[0125][0-9]{8}$/.test(value)) {
    return "Enter an 11-digit mobile number, like 01012345678.";
  }
  if (field.id === "address" && value.length < 10) return "Enter your full address (at least 10 characters).";
  if (field.id === "message" && value.length < 10) return "Write at least 10 characters.";
  return "";
}

function validate(field) {
  const message = getError(field);
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

const fields = form.querySelectorAll("input, textarea");

fields.forEach(function (field) {
  // While typing, re-check only the fields that already show an error
  field.addEventListener("input", function () {
    success.hidden = true;
    if (field.getAttribute("aria-invalid") === "true") validate(field);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // there is no backend, so do not reload the page
  let isValid = true;
  fields.forEach(function (field) {
    if (!validate(field)) isValid = false;
  });

  if (!isValid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  if (isCheckout && cartTotals().count === 0) {
    success.textContent = "Your cart is empty. Add a product before placing an order.";
  } else if (isCheckout) {
    success.textContent = "Thank you! Your order has been placed.";
    save("cart", {});
    updateCartCount();
    document.getElementById("total").textContent = "0 EGP";
    form.reset();
  } else {
    success.textContent = "Thank you! Your message has been sent.";
    form.reset();
  }
  success.hidden = false;
});
