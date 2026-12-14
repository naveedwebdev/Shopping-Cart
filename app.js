
// Products Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 3500
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 5000
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 4500
    },
    {
        id: 4,
        name: "Digital Camera",
        price: 12000
    },
    {
        id: 5,
        name: "Smart Watch Pro",
        price: 6500
    },
    {
        id: 6,
        name: "Wireless Earbuds",
        price: 2800
    }
];

// Shopping Cart Array
let cart = [];

// Add Product To Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Increase Quantity
function increaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    updateCart();
}

// Decrease Quantity
function decreaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {
            removeItem(id);
            return;
        }
    }

    updateCart();
}

// Remove Product
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Clear All Cart
function clearCart() {

    cart = [];

    updateCart();
}

// Update Shopping Cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const totalElement = document.getElementById("total");

    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    // Empty Cart Message
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    // Display Cart Products
    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <h4>${item.name}</h4>

                <p class="item-price">
                    Rs. ${item.price.toLocaleString("en-PK")}
                </p>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;
    });

    // Update Total Price
    totalElement.textContent =
        total.toLocaleString("en-PK");

    // Update Cart Count
    cartCount.textContent = count;
}

// Initial Cart Update
updateCart();
