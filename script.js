// Add to Cart
function addtocart() {
  alert("🛒 Item added to cart successfully!");
}

// Buy Now
function buynow() {
  let loggedIn = localStorage.getItem("loggedIn");

  if (loggedIn === "yes") {
    window.location.href = "address.html";
  } else {
    // save that user came from buy now
    localStorage.setItem("afterLogin", "address");
    window.location.href = "new.html";
  }
}

// Sign In Success
function signInSuccess(event) {
  alert("Function called");
  event.preventDefault(); // 🔴 VERY IMPORTANT

  localStorage.setItem("loggedIn", "yes");

  let redirect = localStorage.getItem("afterLogin");
  alert(localStorage.getItem("loggedIn"));

  if (redirect === "address") {
    localStorage.removeItem("afterLogin");
    window.location.href = "address.html";
  } else {
    window.location.href = "home.html";
  }
}
function showSuccessMessage(event) {
  event.preventDefault(); // stop page reload

  alert("✅ Successfully! Your product will be delivered soon.");
}