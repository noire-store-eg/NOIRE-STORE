
const products = [
    {
        id: 1,
        name: "Essential Oversized T-Shirt",
        price: 450,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
        category: "ESSENTIALS",
        description: "A premium everyday oversized t-shirt designed for comfort, simplicity and modern style.",
        colors: ["Black", "White", "Olive"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "Classic Black Hoodie",
        price: 850,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900",
        category: "STREETWEAR",
        description: "A clean everyday hoodie with a relaxed fit and timeless streetwear attitude.",
        colors: ["Black", "Gray"],
        sizes: ["M", "L", "XL"]
    },
    {
        id: 3,
        name: "Urban Casual Shirt",
        price: 650,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900",
        category: "CASUAL",
        description: "A versatile casual shirt made for effortless everyday outfits.",
        colors: ["White", "Blue"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        name: "Relaxed Fit Jeans",
        price: 950,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900",
        category: "DENIM",
        description: "Relaxed fit denim with a modern silhouette for everyday wear.",
        colors: ["Blue", "Black"],
        sizes: ["30", "32", "34", "36"]
    }
];

// Get Product Elements
const productContainer = document.getElementById("product-details");

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);

// Selected Options
let selectedColor = "";
let selectedSize = "";

// Display Product
if (product) {

    productContainer.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-detail-info">

            <p class="detail-category">${product.category}</p>

            <h1>${product.name}</h1>

            <p class="detail-price">
                ${product.price.toLocaleString("en-EG")} EGP
            </p>

            <p class="detail-description">
                ${product.description}
            </p>

            <div class="detail-option">
                <h3>SELECT COLOR</h3>

                <div class="option-list">
                    ${product.colors.map(color => `
                        <button class="option-button color-option"
                                data-color="${color}">
                            ${color}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="detail-option">
                <h3>SELECT SIZE</h3>

                <div class="option-list">
                    ${product.sizes.map(size => `
                        <button class="option-button size-option"
                                data-size="${size}">
                            ${size}
                        </button>
                    `).join("")}
                </div>
            </div>

            <button class="detail-add-btn" id="detail-add-btn">
                ADD TO BAG
            </button>

            <p id="selection-message"></p>

        </div>
    `;

    // Select Color
    const colorButtons = document.querySelectorAll(".color-option");

    colorButtons.forEach(button => {

        button.addEventListener("click", function() {

            colorButtons.forEach(item => {
                item.classList.remove("selected");
            });

            this.classList.add("selected");

            selectedColor = this.dataset.color;

            document.getElementById("selection-message").textContent = "";

        });

    });

    // Select Size
    const sizeButtons = document.querySelectorAll(".size-option");

    sizeButtons.forEach(button => {

        button.addEventListener("click", function() {

            sizeButtons.forEach(item => {
                item.classList.remove("selected");
            });

            this.classList.add("selected");

            selectedSize = this.dataset.size;

            document.getElementById("selection-message").textContent = "";

        });

    });

    // Add To Bag
    const addButton = document.getElementById("detail-add-btn");

    addButton.addEventListener("click", function() {

        const message = document.getElementById("selection-message");

        // Check Selections
        if (!selectedColor || !selectedSize) {

            message.textContent = "Please select a color and size first.";
            message.style.color = "#c0392b";

            return;
        }

        // Get Saved Cart
        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("noire-cart")) || [];
        } catch (error) {
            cart = [];
        }

        // Find Existing Product With Same Options
        const existingItem = cart.find(item =>
            item.product.id === product.id &&
            item.color === selectedColor &&
            item.size === selectedSize
        );

        // Increase Quantity Or Add New Item
        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                product: {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image
                },
                color: selectedColor,
                size: selectedSize,
                quantity: 1
            });

        }

        // Save Cart
        localStorage.setItem("noire-cart", JSON.stringify(cart));

        // Success Message
        message.textContent = "Product added to your bag successfully!";
        message.style.color = "#668000";

        addButton.textContent = "ADDED TO BAG ✓";

    });

} else {

    productContainer.innerHTML = `
        <p class="product-not-found">
            Product not found.
            <a href="index.html#shop">Back to store</a>
        </p>
    `;

}
