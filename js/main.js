let cateegory_nav_list = document.querySelector(".category_nav_list");
let category_btn = document.querySelector(".category_btn");
category_btn.addEventListener("click", () => {
  cateegory_nav_list.classList.toggle("active");
});

let nav_links = document.querySelector(".nav_links")
function open_menu() {
    nav_links.classList.toggle('active')
}




const toggleBtns = document.querySelectorAll(".toggle-btn");
const loginForm = document.querySelector(".login-form");
const signupForm = document.querySelector(".signup-form");

toggleBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    const formType = this.getAttribute("data-form");

    // Update active button
    toggleBtns.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    // Switch forms with animation
    if (formType === "login") {
      loginForm.classList.add("active");
      loginForm.classList.remove("inactive");
      signupForm.classList.remove("active");
      signupForm.classList.add("inactive");
    } else {
      signupForm.classList.add("active");
      signupForm.classList.remove("inactive");
      loginForm.classList.remove("active");
      loginForm.classList.add("inactive");
    }

    // Clear any existing messages
    clearMessages();
  });
});

// Password toggle functionality
function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

// Clear all messages
function clearMessages() {
  const messages = document.querySelectorAll(
    ".success-message, .error-message"
  );
  messages.forEach((msg) => {
    msg.style.display = "none";
  });
}

// Login form submission
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector(".submit-btn");
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  // Clear previous messages
  clearMessages();

  // Validation
  if (!email || !password) {
    showMessage("loginError", "Please fill in all fields");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("loginError", "Please enter a valid email address");
    return;
  }

  // Show loading state
  btn.classList.add("loading");
  btn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    btn.classList.remove("loading");
    btn.disabled = false;

    // Simulate successful login
    showMessage("loginSuccess", "Login successful! Redirecting...");

    // Redirect after success message
    setTimeout(() => {
      // window.location.href = '/dashboard';
      console.log("Redirecting to dashboard...");
    }, 1500);
  }, 2000);
});

// Signup form submission
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector(".submit-btn");
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const agreeTerms = document.getElementById("agreeTerms").checked;

  // Clear previous messages
  clearMessages();

  // Validation
  if (!name || !email || !password || !confirmPassword) {
    showMessage("signupError", "Please fill in all fields");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("signupError", "Please enter a valid email address");
    return;
  }

  if (password.length < 8) {
    showMessage("signupError", "Password must be at least 8 characters long");
    return;
  }

  if (password !== confirmPassword) {
    showMessage("signupError", "Passwords do not match");
    return;
  }

  if (!agreeTerms) {
    showMessage(
      "signupError",
      "Please agree to the Terms of Service and Privacy Policy"
    );
    return;
  }

  // Show loading state
  btn.classList.add("loading");
  btn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    btn.classList.remove("loading");
    btn.disabled = false;

    // Simulate successful signup
    showMessage(
      "signupSuccess",
      "Account created successfully! Please check your email to verify your account."
    );

    // Reset form after success
    setTimeout(() => {
      this.reset();
    }, 2000);
  }, 2500);
});

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show messages function
function showMessage(elementId, message) {
  const messageElement = document.getElementById(elementId);
  messageElement.textContent = message;
  messageElement.style.display = "block";

  // Auto-hide error messages after 5 seconds
  if (elementId.includes("Error")) {
    setTimeout(() => {
      messageElement.style.display = "none";
    }, 5000);
  }
}

// Social login function
function socialLogin(provider) {
  const providerName = provider === "google" ? "Google" : "Facebook";

  // Show loading state for social login
  const socialBtns = document.querySelectorAll(".social-btn");
  socialBtns.forEach((btn) => {
    btn.style.pointerEvents = "none";
    btn.style.opacity = "0.7";
  });

  setTimeout(() => {
    socialBtns.forEach((btn) => {
      btn.style.pointerEvents = "auto";
      btn.style.opacity = "1";
    });

    alert(`${providerName} login integration would be implemented here`);
    console.log(`Initiating ${providerName} OAuth flow...`);
  }, 1500);
}

// Forgot password function
function showForgotPassword() {
  const email = prompt(
    "Please enter your email address to reset your password:"
  );
  if (email && isValidEmail(email)) {
    showMessage(
      "loginSuccess",
      `Password reset link has been sent to ${email}`
    );
  } else if (email) {
    showMessage("loginError", "Please enter a valid email address");
  }
}

// Terms and Privacy functions
function showTerms() {
  alert("Terms of Service would be displayed here");
  console.log("Opening Terms of Service...");
}

function showPrivacy() {
  alert("Privacy Policy would be displayed here");
  console.log("Opening Privacy Policy...");
}

// Input validation animations
const inputs = document.querySelectorAll("input");
inputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.classList.add("focused");
  });

  input.addEventListener("blur", function () {
    this.parentElement.classList.remove("focused");
  });

  // Real-time validation feedback
  input.addEventListener("input", function () {
    if (this.type === "email" && this.value) {
      if (isValidEmail(this.value)) {
        this.style.borderColor = "#28a745";
      } else {
        this.style.borderColor = "#dc3545";
      }
    }

    if (this.id === "confirmPassword" && this.value) {
      const password = document.getElementById("signupPassword").value;
      if (this.value === password) {
        this.style.borderColor = "#28a745";
      } else {
        this.style.borderColor = "#dc3545";
      }
    }
  });
});

// Keyboard navigation support
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const activeForm = document.querySelector(".form.active");
    const submitBtn = activeForm.querySelector(".submit-btn");
    if (document.activeElement.tagName !== "BUTTON") {
      submitBtn.click();
    }
  }
});

// Initialize form
document.addEventListener("DOMContentLoaded", function () {
  // Set focus on first input
  setTimeout(() => {
    document.getElementById("loginEmail").focus();
  }, 500);
});

const signup_login = document.querySelector(".btns");
const auth_container = document.querySelector(".auth-container");
const slider = document.querySelector(".slider");
const banners_4 = document.querySelector(".banners_4");
const slide = document.querySelector(".slide");
const banners = document.querySelector(".banners");
const footer = document.querySelector("footer");
const body = document.body;
const checkout_remove = document.querySelector('.checkout')
signup_login.addEventListener("click", () => {
  auth_container.classList.toggle("active");
  body.style.overflow = auth_container.classList.contains("active")
    ? "hidden"
    : "auto";
});
// Close the auth container when clicking outside the form
// Close the auth container when pressing the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    auth_container.classList.remove("active");
    body.style.overflow = "auto";
  }
});
// Close the auth container when clicking outside the form
slider.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});
banners_4.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});
slide.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});
banners.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});
footer.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});
if(checkout_remove) {
checkout_remove.addEventListener("click", () => {
  auth_container.classList.remove("active");
  body.style.overflow = "auto";
});

}

//####################################

let cart = document.querySelector(".cart");
function open_close_cart() {
  cart.classList.toggle("active");
}

fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const addToCartButton = document.querySelectorAll(".btn_add_cart");

    addToCartButton.forEach((button) => {
      button.addEventListener("click", (event) => {
        const productId = event.target.getAttribute("data-id");
        const selectedProduct = data.find((product) => product.id == productId);

        addToCart(selectedProduct);

        const allMatchingButtons = document.querySelectorAll(
          `.btn_add_cart[data-id="${productId}"]`
        );
        allMatchingButtons.forEach((btn) => {
          btn.classList.add("active");
          btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item In Cart`;
        });
      });
    });
  });


function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCart();
}


function updateCart() {
  const cartItemsContainer = document.getElementById("cart_items");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const checkout_items = document.getElementById('checkout_items');

  let items_input = document.getElementById('items')
  let total_price_input = document.getElementById('total_price')
  let count_items_input = document.getElementById('count_items')

  if(checkout_items) {

    checkout_items.innerHTML = ""

    items_input.value = "";
    total_price_input.value = "";
    count_items_input.value = "";

  }

  let total_Price = 0;
  let total_Count = 0;

  cartItemsContainer.innerHTML = "";

  cart.forEach((item, index) => {

    let total_items_price = item.price * item.quantity;
    total_Price += total_items_price;
    total_Count += item.quantity;

    // Checkout input 
  if(checkout_items) {
  items_input.value += item.name + "  &&  " + "price : " + total_items_price + "  &&  " + "count : " + item.quantity + "\n";
total_price_input.value = total_Price + 20;
count_items_input.value = total_Count;
}

    cartItemsContainer.innerHTML += `

<div class="item_cart">  
      <img src="${item.img}" alt="">
    <div class="content">
        <h4>${item.name}</h4>
        <p class="price_cart">$${total_items_price}</p>
        <div class="quantity_control">
          <button class="decrease_quantity btn" data-index="${index}">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="increase_quantity btn" data-index="${index}">+</button>
        </div>
    </div>
      <button class="delete_item" data-inex="${index}"><i class="fa-solid fa-trash-can"></i></button>
</div>

    `

if(checkout_items) {

  checkout_items.innerHTML += `

                  <div class="item_cart">
                    <div class="image_name">
                        <img src="${item.img}"  alt="">
                        <div class="content">
                            <h4>>${item.name}</h4>
                            <p class="price_cart">$${total_items_price}</p>
                            <div class="quantity_control">
                                <button class="decrease_quantity btn" data-index="${index}">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="increase_quantity btn" data-index="${index}">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="delete_item" data-inex="${index}"><i class="fa-solid fa-trash-can"></i></button>
                </div>

  `
}

  });

const price_cart_total = document.querySelector('.price_cart_total');
const count_item_cart = document.querySelector('.count_item_cart');
const count_item_header = document.querySelector('.count_item_header');

price_cart_total.innerHTML = `${total_Price}`
count_item_cart.innerHTML = total_Count
count_item_header.innerHTML = total_Count

if(checkout_items) {
  const subtotal_checkout = document.querySelector('.subtotal_checkout')
  const total_checkout = document.querySelector('.total_checkout')

  subtotal_checkout.innerHTML= `$${total_Price}`

    total_checkout.innerHTML= `$${total_Price + 20}`;
}

const increaseButtons = document.querySelectorAll('.increase_quantity')
const decreaseButtons = document.querySelectorAll('.decrease_quantity')

increaseButtons.forEach(button => {
    button.addEventListener('click' , (event) =>{
        const itemIndex = event.target.getAttribute('data-index')
        increaseQuantity(itemIndex)
    })
})
decreaseButtons.forEach(button => {
    button.addEventListener('click' , (event) =>{
        const itemIndex = event.target.getAttribute('data-index')
        decreaseQuantity(itemIndex)
    })
})
   
function increaseQuantity(index) {
    let cart =JSON.parse(localStorage.getItem('cart')) || []
    cart[index].quantity += 1
    localStorage.setItem('cart' , JSON.stringify(cart))
    updateCart()
}
function decreaseQuantity(index) {
    let cart =JSON.parse(localStorage.getItem('cart')) || []
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1
    }
    localStorage.setItem('cart' , JSON.stringify(cart))
    updateCart()
}

  const deletButtons = document.querySelectorAll(".delete_item");
  deletButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemIndex = event.target.closest("button").getAttribute("data-inex");
      removeFromCart(itemIndex);
    });
  });
}
  



function removeFromCart(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const removeProduct = cart.splice(index, 1)[0];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  updateButtonsState(removeProduct.id);
}

function updateButtonsState(productId) {
  const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`);
  allMatchingButtons.forEach((button) => {
    button.classList.remove("active");
    button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
  });
}
updateCart();
