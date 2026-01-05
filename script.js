/* ===== PRODUCTS DATA ===== */
const products = [
    { id: 1, name: "Laptop", price: 55000, rating: 5 },
    { id: 2, name: "Mobile", price: 18000, rating: 4 },
    { id: 3, name: "Headphones", price: 2500, rating: 4 },
    { id: 4, name: "Shoes", price: 2999, rating: 5 }
];

let cart = [];
let wishlist = [];

/* ===== DISPLAY PRODUCTS ===== */
const productBox = document.getElementById("products");

function showProducts() {
    productBox.innerHTML = "";

    products.forEach(p => {
        productBox.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <div class="price">₹${p.price}</div>
                <div class="rating">⭐ ${p.rating}</div>

                <div class="actions">
                    <button onclick="addToCart(${p.id})">Add to Cart</button>
                    <button onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
                </div>
            </div>
        `;
    });
}

/* ===== CART ===== */
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Cart is empty</p>";
        return;
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}</p>
        `;
    });
}

/* ===== WISHLIST ===== */
function addToWishlist(id) {
    const item = products.find(p => p.id === id);
    wishlist.push(item);
    updateWishlist();
}

function updateWishlist() {
    const wishlistItems = document.getElementById("wishlistItems");
    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = "<p>Wishlist is empty</p>";
        return;
    }

    wishlist.forEach(item => {
        wishlistItems.innerHTML += `
            <p>${item.name} ⭐ ${item.rating}</p>
        `;
    });
}

/* ===== TOGGLE SECTIONS ===== */
function toggleCart() {
    document.getElementById("cartPanel").style.display = "block";
    document.getElementById("wishlistPanel").style.display = "none";
}

function toggleWishlist() {
    document.getElementById("wishlistPanel").style.display = "block";
    document.getElementById("cartPanel").style.display = "none";
}

/* ===== INITIAL LOAD ===== */
showProducts();
