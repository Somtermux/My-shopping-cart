// ---------------- LOGIN ----------------
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;
      let message = document.getElementById("loginMessage");

      if (user === "admin" && pass === "1234") {
        message.textContent = "✅ Login successful!";
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      } else {
        message.textContent = "❌ Invalid username or password!";
      }
    });
  }
});

// ---------------- CART ----------------

// Function to add items to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Function to render cart items
function renderCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItemsDiv = document.getElementById("cartItems");
  let total = 0;

  // Clear existing cart items to prevent duplicates
  cartItemsDiv.innerHTML = "";

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      // Create a div for each cart item
      let itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item"); // Use a class for styling
      itemDiv.innerHTML = `
        <p>${index + 1}. ${item.name} - ₹${item.price}</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsDiv.appendChild(itemDiv);

      total += item.price;
    });

    // Discount
    let discount = 0;
    if (total > 10000) discount = total * 0.1;
    let finalTotal = total - discount;

    document.getElementById("cartTotal").innerText = "Total: ₹" + finalTotal.toFixed(2);
    document.getElementById("discount").innerText = "Discount Applied: ₹" + discount.toFixed(2);

    // Shipping date (5 days later)
    let today = new Date();
    let shippingDate = new Date(today);
    shippingDate.setDate(today.getDate() + 5);
    document.getElementById("shippingDate").innerText =
      "Estimated Delivery: " + shippingDate.toDateString();
  }
}

// Function to remove item from cart
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1); // Remove 1 item at the specified index
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart(); // Re-render the cart to update the display
}

// Add event listener to the cart items container to handle clicks on remove buttons
if (window.location.pathname.includes("cart.html")) {
  renderCart(); // Initial rendering when the page loads

  document.getElementById("cartItems").addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
      let index = e.target.getAttribute("data-index");
      removeItem(index);
    }
  });

  // Handle checkout form submission
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault(); // Prevents the form from submitting and reloading the page
    alert("✅ Order placed successfully! Thank you for your purchase.");
    localStorage.removeItem("cart"); // Clear the cart data
    renderCart(); // Update the display to show an empty cart
  });
}
