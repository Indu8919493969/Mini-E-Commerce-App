
// Product details
const products = [
    {
        id: 1,
        name: "Headphones",
        price: 799,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Shoes",
        price: 999,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 4,
        name: "Backpack",
        price: 699,
        image: "https://placehold.co/300x200?text=Backpack"
    }
];

let cart = [];

// Get HTML elements
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

// Display products
function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    updateCart();
}

// Update shopping cart
function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.textContent = cart.length;

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPrice.textContent = total;
}

// Remove product
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Checkout button
document.getElementById("checkout-btn").addEventListener("click", function() {
    const modal = document.getElementById("checkout-modal");
    const details = document.getElementById("checkout-details");

    if (cart.length === 0) {
        details.innerHTML = "<p>Your cart is empty!</p>";
    } else {
        details.innerHTML = `
            <p>Total items: ${cart.length}</p>
            <p>Total amount: ₹${totalPrice.textContent}</p>
            <p>Thank you for shopping!</p>
        `;
    }

    modal.style.display = "flex";
});

// Close checkout modal
document.getElementById("close-modal").addEventListener("click", function() {
    document.getElementById("checkout-modal").style.display = "none";
});

// Start the app
displayProducts();
