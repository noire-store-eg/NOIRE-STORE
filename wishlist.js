
const products = [
    {
        id: 1,
        name: "Essential Oversized T-Shirt",
        price: 450,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 2,
        name: "Classic Black Hoodie",
        price: 850,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 3,
        name: "Urban Casual Shirt",
        price: 650,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 4,
        name: "Relaxed Fit Jeans",
        price: 950,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    }
];

const wishlistGrid = document.getElementById("wishlist-grid");

let wishlist = JSON.parse(localStorage.getItem("noire-wishlist")) || [];

function displayWishlist() {

    const favoriteProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    if (favoriteProducts.length === 0) {

        wishlistGrid.innerHTML = `
            <div class="wishlist-empty">
                <h2>YOUR WISHLIST IS EMPTY</h2>
                <p>You haven't saved any favorites yet.</p>
                <a href="index.html#shop">DISCOVER PRODUCTS →</a>
            </div>
        `;

        return;
    }

    wishlistGrid.innerHTML = favoriteProducts.map(product => `
        <article class="product-card">

            <a href="product.html?id=${product.id}">
                <img class="product-image"
                     src="${product.image}"
                     alt="${product.name}">
            </a>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>
                    ${product.price.toLocaleString("en-EG")} EGP
                </p>

                <a href="product.html?id=${product.id}"
                   class="view-details">
                    VIEW DETAILS →
                </a>

                <button class="remove-wishlist"
                        data-id="${product.id}">
                    REMOVE FROM WISHLIST ×
                </button>

            </div>

        </article>
    `).join("");
}

wishlistGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".remove-wishlist");

    if (!button) return;

    const productId = Number(button.dataset.id);

    wishlist = wishlist.filter(id => id !== productId);

    localStorage.setItem(
        "noire-wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();

});

displayWishlist();
