const products = [
    {
        id: 1,
        name: "Printed Cotton Shirt",
        price: 599,
        img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400"
    },
    {
        id: 2,
        name: "Women Floral Maxi Dress",
        price: 899,
        img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400"
    },
    {
        id: 3,
        name: "Casual Sneakers",
        price: 1299,
        img: "https://images.unsplash.com/photo-1528701800489-20be3c9e7b2e?w=400"
    }
];

let cart = [];
const productGrid = document.getElementById("product-grid");

function loadProducts(list = products) {
    productGrid.innerHTML = "";

    list.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" class="product-img">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₹${product.price}</div>
                <button onclick="addToCart(${product.id})">Add to Bag</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    document.getElementById("bag-count").innerText = `(${cart.length})`;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your bag is empty</p>";
        totalPrice.innerText = "₹0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price;
        cartItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    });

    totalPrice.innerText = `₹${total}`;
}

function openCart() {
    document.getElementById("cart-sidebar").classList.add("active");
}

function closeCart() {
    document.getElementById("cart-sidebar").classList.remove("active");
}

function searchProducts() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
    loadProducts(filtered);
}

loadProducts();