
const products = [
    {
        id: 1,
        name: "Essential Oversized T-Shirt",
        price: 450,
        category: "t-shirts",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 2,
        name: "Classic Black Hoodie",
        price: 850,
        category: "hoodies",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 3,
        name: "Urban Casual Shirt",
        price: 650,
        category: "shirts",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 4,
        name: "Relaxed Fit Jeans",
        price: 950,
        category: "jeans",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    }
];

// HTML Elements
const productGrid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const cartOverlay = document.getElementById("cart-overlay");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Search Elements
const searchBtn = document.getElementById("search-btn");
const searchContainer = document.getElementById("search-container");
const searchInput = document.getElementById("search-input");
const closeSearch = document.getElementById("close-search");

// Filter Elements
const priceFilter = document.getElementById("price-filter");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const resetFilters = document.getElementById("reset-filters");

// Mobile Navigation Elements
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const mobileNav = document.getElementById("main-nav");
const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");

// Storage
let cart = JSON.parse(localStorage.getItem("noire-cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("noire-wishlist")) || [];

// Search Query
let searchQuery = "";

// Toast Notifications
const toastContainer = document.createElement("div");
toastContainer.className = "toast-container";
document.body.appendChild(toastContainer);

function showToast(message, type = "success") {
    const toast = document.createElement("div");

    toast.className = `noire-toast ${type}`;

    const icon = type === "success" ? "✓" : "♡";

    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    setTimeout(() => {
        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2500);
}

// Quick View Modal
const quickViewModal = document.createElement("div");

quickViewModal.className = "quick-view-overlay";

quickViewModal.innerHTML = `
    <div class="quick-view-panel">
        <button class="quick-view-close" aria-label="Close Quick View">
            &times;
        </button>

        <div class="quick-view-content" id="quick-view-content"></div>
    </div>
`;

document.body.appendChild(quickViewModal);

const quickViewContent = document.getElementById("quick-view-content");

// Save Cart
function saveCart() {
    localStorage.setItem("noire-cart", JSON.stringify(cart));
}

// Save Wishlist
function saveWishlist() {
    localStorage.setItem("noire-wishlist", JSON.stringify(wishlist));
}

// Display Products
function displayProducts() {
    if (!productGrid) return;

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

        const maxPrice = priceFilter
            ? priceFilter.value
            : "all";

        const matchesPrice =
            maxPrice === "all" ||
            product.price < Number(maxPrice);

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesPrice && matchesCategory;
    });

    // Sort Products
    const sortValue = sortFilter
        ? sortFilter.value
        : "default";

    if (sortValue === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name-az") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortValue === "name-za") {
        filteredProducts.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    // No Results
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="no-results">
                <h3>NO PRODUCTS FOUND</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }

    // Render Products
    productGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <div class="product-image-wrapper">
                <a href="product.html?id=${product.id}">
                    <img
                        class="product-image"
                        src="${product.image}"
                        alt="${product.name}"
                    >
                </a>

                <button
                    class="wishlist-btn ${wishlist.includes(product.id) ? "active" : ""}"
                    data-wishlist-id="${product.id}"
                    aria-label="Add to wishlist"
                >
                    ${wishlist.includes(product.id) ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <h3>
                    <a href="product.html?id=${product.id}">
                        ${product.name}
                    </a>
                </h3>

                <p>
                    ${product.price.toLocaleString("en-EG")} EGP
                </p>

                <button
                    class="quick-view-btn"
                    data-quick-view-id="${product.id}"
                    type="button"
                >
                    QUICK VIEW
                </button>

                <a
                    href="product.html?id=${product.id}"
                    class="view-details"
                >
                    VIEW DETAILS →
                </a>

                <button class="add-to-cart" data-id="${product.id}">
                    ADD TO BAG +
                </button>
            </div>
        </article>
    `).join("");
}

// Open Quick View
function openQuickView(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    quickViewContent.innerHTML = `
        <div class="quick-view-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="quick-view-info">
            <p class="quick-view-category">
                ${product.category.toUpperCase()}
            </p>

            <h2>${product.name}</h2>

            <p class="quick-view-price">
                ${product.price.toLocaleString("en-EG")} EGP
            </p>

            <p class="quick-view-description">
                Discover this NOIRÉ essential.
                Explore the full product page for more details.
            </p>

            <a
                href="product.html?id=${product.id}"
                class="quick-view-details"
            >
                VIEW FULL DETAILS →
            </a>
        </div>
    `;

    quickViewModal.classList.add("active");
    document.body.classList.add("modal-open");
}

// Close Quick View
function closeQuickView() {
    quickViewModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

// Quick View Click Events
if (productGrid) {
    productGrid.addEventListener("click", function(event) {
        const quickViewButton = event.target.closest(".quick-view-btn");

        if (quickViewButton) {
            const productId = Number(
                quickViewButton.dataset.quickViewId
            );

            openQuickView(productId);
            return;
        }
    });
}

// Close Quick View Button
const quickViewClose = quickViewModal.querySelector(".quick-view-close");

quickViewClose.addEventListener("click", closeQuickView);

// Close Quick View Outside Panel
quickViewModal.addEventListener("click", function(event) {
    if (event.target === quickViewModal) {
        closeQuickView();
    }
});

// Open Search
function openSearch() {
    if (!searchContainer) return;

    searchContainer.classList.add("active");

    if (searchInput) {
        searchInput.focus();
    }
}

// Close Search
function hideSearch() {
    if (!searchContainer) return;

    searchContainer.classList.remove("active");

    if (searchInput) {
        searchInput.value = "";
        searchQuery = "";
        displayProducts();
    }
}

// Search Products
if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchQuery = this.value.trim();

        displayProducts();

        const shopSection = document.getElementById("shop");

        if (shopSection) {
            shopSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

// Search Buttons
if (searchBtn) {
    searchBtn.addEventListener("click", openSearch);
}

if (closeSearch) {
    closeSearch.addEventListener("click", hideSearch);
}

// Price Filter
if (priceFilter) {
    priceFilter.addEventListener("change", displayProducts);
}

// Category Filter
if (categoryFilter) {
    categoryFilter.addEventListener("change", displayProducts);
}

// Sort Filter
if (sortFilter) {
    sortFilter.addEventListener("change", displayProducts);
}

// Reset Filters
if (resetFilters) {
    resetFilters.addEventListener("click", function() {
        searchQuery = "";

        if (searchInput) {
            searchInput.value = "";
        }

        if (priceFilter) {
            priceFilter.value = "all";
        }

        if (categoryFilter) {
            categoryFilter.value = "all";
        }

        if (sortFilter) {
            sortFilter.value = "default";
        }

        displayProducts();
    });
}

// Update Cart
function updateCart() {
    if (!cartCount || !cartItems || !cartTotal) return;

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">
                Your bag is currently empty.
            </p>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-product">
                <img
                    src="${item.product.image}"
                    alt="${item.product.name}"
                >

                <div>
                    <h3>${item.product.name}</h3>

                    <p>
                        ${item.product.price.toLocaleString("en-EG")} EGP
                    </p>

                    ${item.color ? `<p>Color: ${item.color}</p>` : ""}
                    ${item.size ? `<p>Size: ${item.size}</p>` : ""}

                    <div class="quantity-controls">
                        <button
                            data-action="decrease"
                            data-id="${item.product.id}"
                            data-color="${item.color || ""}"
                            data-size="${item.size || ""}"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="increase"
                            data-id="${item.product.id}"
                            data-color="${item.color || ""}"
                            data-size="${item.size || ""}"
                        >
                            +
                        </button>
                    </div>

                    <button
                        class="remove-item"
                        data-action="remove"
                        data-id="${item.product.id}"
                        data-color="${item.color || ""}"
                        data-size="${item.size || ""}"
                    >
                        REMOVE
                    </button>
                </div>
            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    cartTotal.textContent =
        total.toLocaleString("en-EG") + " EGP";

    saveCart();
}

// Open Cart
function openCart() {
    if (cartOverlay) {
        cartOverlay.classList.add("active");
    }
}

// Close Cart
function hideCart() {
    if (cartOverlay) {
        cartOverlay.classList.remove("active");
    }
}

// Add Product to Cart
function addToCart(product, color = "", size = "") {
    const existingItem = cart.find(item =>
        item.product.id === product.id &&
        item.color === color &&
        item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            product: product,
            color: color,
            size: size,
            quantity: 1
        });
    }

    updateCart();
    showToast("Product added to your bag");
}

// Product Grid Buttons
if (productGrid) {
    productGrid.addEventListener("click", function(event) {
        // Wishlist Button
        const wishlistButton = event.target.closest(".wishlist-btn");

        if (wishlistButton) {
            const productId = Number(wishlistButton.dataset.wishlistId);

            if (wishlist.includes(productId)) {
                wishlist = wishlist.filter(id => id !== productId);
                showToast("Removed from wishlist", "success");
            } else {
                wishlist.push(productId);
                showToast("Added to wishlist", "success");
            }

            saveWishlist();
            displayProducts();
            return;
        }

        // Add To Cart Button
        const button = event.target.closest(".add-to-cart");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const product = products.find(
            item => item.id === productId
        );

        if (!product) return;

        addToCart(product);

        button.textContent = "ADDED ✓";

        setTimeout(() => {
            button.textContent = "ADD TO BAG +";
        }, 1000);
    });
}

// Cart Buttons
if (cartBtn) {
    cartBtn.addEventListener("click", openCart);
}

if (closeCart) {
    closeCart.addEventListener("click", hideCart);
}

// Close Cart When Clicking Outside
if (cartOverlay) {
    cartOverlay.addEventListener("click", function(event) {
        if (event.target === cartOverlay) {
            hideCart();
        }
    });
}

// Increase, Decrease and Remove Products
if (cartItems) {
    cartItems.addEventListener("click", function(event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const productId = Number(button.dataset.id);
        const color = button.dataset.color || "";
        const size = button.dataset.size || "";
        const action = button.dataset.action;

        const item = cart.find(item =>
            item.product.id === productId &&
            item.color === color &&
            item.size === size
        );

        if (!item) return;

        if (action === "increase") {
            item.quantity++;
        }

        if (action === "decrease") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(currentItem => currentItem !== item);
            }
        }

        if (action === "remove") {
            cart = cart.filter(currentItem => currentItem !== item);
        }

        updateCart();
    });
}

// Mobile Navigation
function openMobileMenu() {
    if (!mobileNav || !mobileMenuOverlay) return;

    mobileNav.classList.add("active");
    mobileMenuOverlay.classList.add("active");
    document.body.classList.add("menu-open");

    if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute("aria-expanded", "true");
        mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
    }
}

function closeMobileMenu() {
    if (!mobileNav || !mobileMenuOverlay) return;

    mobileNav.classList.remove("active");
    mobileMenuOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
    }
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", openMobileMenu);
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", closeMobileMenu);
}

if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener("click", closeMobileMenu);
}

if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });
}

// Close Quick View and Mobile Menu with Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeQuickView();
        closeMobileMenu();
    }
});

// Start Website
displayProducts();
updateCart();
