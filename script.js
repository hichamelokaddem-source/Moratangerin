
/* =====================================================
   MORA VINTAGE LOTTERIAA
   ART THAT TELLS A STORY
   Main JavaScript
   ===================================================== */


/* 1. WEBSITE SETTINGS */

const CONFIG = {
  currency: "DH",

  // Replace with your real WhatsApp business number.
  // International format, without + or spaces.
  whatsappNumber: "212600000000",

  depositPercentage: 50,

  storageKey: "moraVintageCart"
};


/* 2. PRODUCT CATALOGUE */

const products = [
  {
    id: 1,
    name: "The Vintage Gallery",
    category: "vintage",
    price: 350,
    description: "Elegant vintage artwork for timeless interiors.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    bestseller: true
  },

  {
    id: 2,
    name: "Classic Automotive",
    category: "automotive",
    price: 450,
    description: "A celebration of classic automotive design.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    bestseller: true
  },

  {
    id: 3,
    name: "Cinema Memories",
    category: "cinema",
    price: 390,
    description: "Cinematic inspiration for your personal space.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    bestseller: false
  },

  {
    id: 4,
    name: "The Explorer",
    category: "explorer",
    price: 420,
    description: "Inspired by exploration and discovery.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    bestseller: true
  },

  {
    id: 5,
    name: "Luxury Living",
    category: "vintage",
    price: 490,
    description: "Sophisticated artwork for luxury interiors.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    bestseller: false
  },

  {
    id: 6,
    name: "Wild Elegance",
    category: "vintage",
    price: 380,
    description: "A striking animal-inspired art piece.",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d",
    bestseller: false
  },

  {
    id: 7,
    name: "Moroccan Heritage",
    category: "moroccan",
    price: 450,
    description: "Inspired by Moroccan architecture and culture.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70",
    bestseller: true
  },

  {
    id: 8,
    name: "Antique Compass",
    category: "explorer",
    price: 520,
    description: "A timeless tribute to navigation and discovery.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    bestseller: false
  },

  {
    id: 9,
    name: "Golden Classics",
    category: "vintage",
    price: 550,
    description: "Vintage-inspired art with a luxurious character.",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342",
    bestseller: true
  }
];


/* 3. PRODUCT CUSTOMIZATION OPTIONS */

const sizes = {
  "30x40": 0,
  "40x60": 100,
  "60x90": 250,
  "80x120": 450,
  "100x150": 700
};

const materials = {
  "Poster": 0,
  "Canvas": 150,
  "Acrylic": 300
};

const frames = {
  "No frame": 0,
  "Black": 100,
  "Gold": 150,
  "Natural Wood": 120
};


/* 4. SHOPPING CART */

let cart = loadCart();


function loadCart() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(item =>
      item &&
      Number.isInteger(item.id) &&
      products.some(product => product.id === item.id) &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );

  } catch (error) {
    console.error("Could not load cart:", error);
    return [];
  }
}


function saveCart() {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      JSON.stringify(cart)
    );
  } catch (error) {
    console.error("Could not save cart:", error);
  }
}


function formatPrice(price) {
  return `${price.toLocaleString("en-US")} ${CONFIG.currency}`;
}


function getCartTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}


function getCartCount() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}


/* 5. RENDER PRODUCTS */

function renderProducts(filter = "all") {

  const grid = document.getElementById("product-grid");

  if (!grid) return;

  const filteredProducts = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  grid.innerHTML = "";

  if (filteredProducts.length === 0) {
    grid.innerHTML = "<p>No products available.</p>";
    return;
  }

  filteredProducts.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy">
      </div>

      <div class="product-info">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="product-price">
          ${formatPrice(product.price)}
        </div>

        <button
          type="button"
          class="btn"
          data-product-id="${product.id}">
          ADD TO CART
        </button>

      </div>
    `;

    grid.appendChild(card);

  });

}


/* 6. RENDER BESTSELLERS */

function renderBestsellers() {

  const grid = document.getElementById("bestseller-grid");

  if (!grid) return;

  grid.innerHTML = "";

  products
    .filter(product => product.bestseller)
    .forEach(product => {

      const card = document.createElement("article");

      card.className = "product-card";

      card.innerHTML = `
        <div class="product-image">

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy">

        </div>

        <div class="product-info">

          <h3>${product.name}</h3>

          <p>${product.description}</p>

          <div class="product-price">
            ${formatPrice(product.price)}
          </div>

          <button
            type="button"
            class="btn"
            data-product-id="${product.id}">
            ADD TO CART
          </button>

        </div>
      `;

      grid.appendChild(card);

    });

}


/* 7. ADD PRODUCT TO CART */

function addToCart(productId, options = {}) {

  const product = products.find(item => item.id === productId);

  if (!product) return;

  const size = options.size || "30x40";
  const material = options.material || "Poster";
  const frame = options.frame || "No frame";

  const price =
    product.price +
    (sizes[size] ?? 0) +
    (materials[material] ?? 0) +
    (frames[frame] ?? 0);

  const cartId = [
    productId,
    size,
    material,
    frame
  ].join("-");

  const existing = cart.find(item => item.cartId === cartId);

  if (existing) {

    existing.quantity += 1;

  } else {

    cart.push({
      cartId,
      id: product.id,
      name: product.name,
      image: product.image,
      size,
      material,
      frame,
      price,
      quantity: 1
    });

  }

  saveCart();
  renderCart();

  alert(`${product.name} added to your cart!`);

}


/* 8. REMOVE PRODUCT */

function removeFromCart(cartId) {

  cart = cart.filter(item => item.cartId !== cartId);

  saveCart();
  renderCart();

}


/* 9. CHANGE QUANTITY */

function changeQuantity(cartId, change) {

  const item = cart.find(item => item.cartId === cartId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(cartId);
    return;
  }

  saveCart();
  renderCart();

}


/* 10. RENDER CART */

function renderCart() {

  const container = document.getElementById("cart-items");

  const count = document.getElementById("cart-count");

  const subtotalElement = document.getElementById("cart-subtotal");

  const totalElement = document.getElementById("cart-total");

  const depositElement = document.getElementById("deposit-total");

  const deliveryElement = document.getElementById("delivery-total");

  const total = getCartTotal();

  const deposit = total * CONFIG.depositPercentage / 100;

  const remaining = total - deposit;

  if (count) {
    count.textContent = getCartCount();
  }

  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(total);
  }

  if (totalElement) {
    totalElement.textContent = formatPrice(total);
  }

  if (depositElement) {
    depositElement.textContent = formatPrice(deposit);
  }

  if (deliveryElement) {
    deliveryElement.textContent = formatPrice(remaining);
  }

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {

    container.innerHTML = `
      <p class="empty-cart-message">
        Your cart is currently empty.
      </p>
    `;

    return;

  }

  cart.forEach(item => {

    const row = document.createElement("div");

    row.className = "cart-item";

    const details = document.createElement("div");

    const title = document.createElement("h3");

    title.textContent = item.name;

    const description = document.createElement("p");

    description.textContent =
      `${item.size} cm | ${item.material} | ${item.frame}`;

    const price = document.createElement("p");

    price.textContent = formatPrice(item.price * item.quantity);

    details.append(title, description, price);

    const controls = document.createElement("div");

    const minus = document.createElement("button");

    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");

    minus.addEventListener("click", () => {
      changeQuantity(item.cartId, -1);
    });

    const quantity = document.createElement("span");

    quantity.textContent = ` ${item.quantity} `;

    const plus = document.createElement("button");

    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");

    plus.addEventListener("click", () => {
      changeQuantity(item.cartId, 1);
    });

    const remove = document.createElement("button");

    remove.type = "button";
    remove.textContent = "Remove";

    remove.addEventListener("click", () => {
      removeFromCart(item.cartId);
    });

    controls.append(minus, quantity, plus, remove);

    row.append(details, controls);

    container.appendChild(row);

  });

}


/* 11. PRODUCT CUSTOMIZATION */

function calculateCustomPrice(productId, size, material, frame) {

  const product = products.find(item => item.id === productId);

  if (!product) return 0;

  return (
    product.price +
    (sizes[size] ?? 0) +
    (materials[material] ?? 0) +
    (frames[frame] ?? 0)
  );

}


/* 12. COLLECTION FILTERS */

function setupFilters() {

  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      buttons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter || "all";

      renderProducts(filter);

    });

  });

}


/* 13. HERO SLIDER */

const slides = [
  {
    title: "TRANSFORM YOUR WALLS INTO ART.",
    description:
      "Discover timeless artwork inspired by history, exploration, cinema and luxury living."
  },

  {
    title: "DISCOVER THE BEAUTY OF VINTAGE.",
    description:
      "Bring character, elegance and timeless stories into your home."
  },

  {
    title: "MAKE EVERY WALL A MASTERPIECE.",
    description:
      "Explore exclusive artwork created to inspire extraordinary interiors."
  }
];

let currentSlide = 0;

let sliderTimer = null;


function showSlide(index) {

  currentSlide = (index + slides.length) % slides.length;

  const title = document.getElementById("hero-title");

  const description = document.getElementById("hero-description");

  const number = document.getElementById("hero-slide-number");

  if (title) {
    title.textContent = slides[currentSlide].title;
  }

  if (description) {
    description.textContent = slides[currentSlide].description;
  }

  if (number) {
    number.textContent =
      `0${currentSlide + 1} / 0${slides.length}`;
  }

}


function startSlider() {

  stopSlider();

  sliderTimer = setInterval(() => {

    showSlide(currentSlide + 1);

  }, 6000);

}


function stopSlider() {

  if (sliderTimer !== null) {
    clearInterval(sliderTimer);
    sliderTimer = null;
  }

}


function setupSlider() {

  const previous = document.getElementById("hero-prev");

  const next = document.getElementById("hero-next");

  if (previous) {

    previous.addEventListener("click", () => {

      showSlide(currentSlide - 1);

      startSlider();

    });

  }

  if (next) {

    next.addEventListener("click", () => {

      showSlide(currentSlide + 1);

      startSlider();

    });

  }

  showSlide(0);

  startSlider();

}


/* 14. CHECKOUT */

function setupCheckout() {

  const form = document.getElementById("checkout-form");

  if (!form) return;

  form.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {

      alert("Please add a product to your cart first.");

      return;

    }

    if (!form.reportValidity()) return;

    const name = document.getElementById("customer-name").value.trim();

    const phone = document.getElementById("customer-phone").value.trim();

    const city = document.getElementById("customer-city").value.trim();

    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !city || !address) {

      alert("Please complete all required fields.");

      return;

    }

    const total = getCartTotal();

    const deposit = total * CONFIG.depositPercentage / 100;

    const remaining = total - deposit;

    let message = "NEW MORA VINTAGE LOTTERIAA ORDER\n\n";

    message += `Customer: ${name}\n`;

    message += `Phone: ${phone}\n`;

    message += `City: ${city}\n`;

    message += `Address: ${address}\n\n`;

    message += "ORDER DETAILS:\n";

    cart.forEach(item => {

      message +=
        `${item.name}\n` +
        `Size: ${item.size} cm\n` +
        `Material: ${item.material}\n` +
        `Frame: ${item.frame}\n` +
        `Quantity: ${item.quantity}\n` +
        `Price: ${formatPrice(item.price * item.quantity)}\n\n`;

    });

    message += `Total: ${formatPrice(total)}\n`;

    message += `50% upfront: ${formatPrice(deposit)}\n`;

    message += `50% on delivery: ${formatPrice(remaining)}\n`;

    message += "\nPlease confirm this order.";

    const whatsappURL =
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener");

    alert(
      "Your order details are ready in WhatsApp. " +
      "Send the message to request confirmation."
    );

  });

}


/* 15. NEWSLETTER */

function setupNewsletter() {

  const form = document.getElementById("newsletter-form");

  if (!form) return;

  form.addEventListener("submit", event => {

    event.preventDefault();

    const email = form.querySelector('input[type="email"]');

    if (!email || !email.checkValidity()) {

      alert("Please enter a valid email address.");

      return;

    }

    alert(
      "Thank you for your interest in MORA VINTAGE LOTTERIAA!"
    );

    form.reset();

  });

}


/* 16. PRODUCT BUTTON EVENTS */

function setupProductButtons() {

  document.addEventListener("click", event => {

    const button = event.target.closest("[data-product-id]");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    addToCart(productId);

  });

}


/* 17. INITIALIZE WEBSITE */

function initializeWebsite() {

  renderProducts();

  renderBestsellers();

  renderCart();

  setupFilters();

  setupSlider();

  setupCheckout();

  setupNewsletter();

  setupProductButtons();

}


/* 18. START */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeWebsite
  );

} else {

  initializeWebsite();

}
