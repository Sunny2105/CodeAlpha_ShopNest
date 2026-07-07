// ===============================
// ShopNest Cart
// ===============================

// Elements
const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");

// ===============================
// CART KEY
// ===============================

const key = "cart";

// Safe cart loading
let cart;

try {

    cart = JSON.parse(localStorage.getItem(key));

} catch {

    cart = [];

}

if (!Array.isArray(cart)) {

    cart = [];

}

// ===============================
// RENDER CART
// ===============================

function renderCart() {

    cartDiv.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartDiv.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>
            </div>
        `;

        totalDiv.innerHTML = "";

        return;
    }

    cart.forEach((item, index) => {

        const qty = Number(item.quantity || 1);

        const price = Number(item.price);

        total += price * qty;

        cartDiv.innerHTML += `

        <div class="card">

            <img
                src="${item.image}"
                alt="${item.name}"
                width="180">

            <div class="cart-info">

                <h2>${item.name}</h2>

                <p>${item.description || ""}</p>

                <h3>₹${price}</h3>

                <p>Quantity : ${qty}</p>

                ${
                    item.size
                        ? `<p>Size : ${item.size}</p>`
                        : ""
                }

                <button onclick="removeItem(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    totalDiv.innerHTML = `

        <h2>Total : ₹${total}</h2>

    `;
}

// ===============================
// REMOVE PRODUCT
// ===============================

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(

        key,

        JSON.stringify(cart)

    );

    renderCart();

}

// ===============================
// CHECKOUT
// ===============================

async function checkout() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("Please login first.");

        localStorage.setItem(

            "redirectAfterLogin",

            "cart.html"

        );

        window.location.href = "login.html";

        return;
    }

    if (cart.length === 0) {

        alert("Cart is empty");

        return;
    }

    const total = cart.reduce((sum, item) => {

        return sum + Number(item.price) * Number(item.quantity || 1);

    }, 0);

    const orderData = {

        user: user.name,

        products: cart,

        totalAmount: total

    };

    try {

        const response = await fetch(

            "http://localhost:5000/api/orders/place",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(orderData)

            }

        );

        const data = await response.json();

        if (response.ok) {

            alert("Order Placed Successfully!");

            localStorage.removeItem(key);

            cart = [];

            renderCart();

            window.location.href = "orders.html";

        } else {

            alert(data.message);

        }

    }

    catch (err) {

        console.log(err);

        alert("Server Error");

    }

}

// ===============================
// GLOBAL
// ===============================

window.removeItem = removeItem;
window.checkout = checkout;

// ===============================
// LOAD
// ===============================

renderCart();