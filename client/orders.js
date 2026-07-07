async function getOrders() {

    const user = JSON.parse(localStorage.getItem("user"));

    // User not logged in
    if (!user) {
        alert("Please login to view your orders.");
        window.location.href = "login.html";
        return;
    }

    try {

        const res = await fetch("http://localhost:5000/api/orders");
        const orders = await res.json();

        const div = document.getElementById("orders");
        div.innerHTML = "";

        let found = false;

        orders.forEach(order => {

            if (order.user === user.name) {

                found = true;

                div.innerHTML += `
                    <div class="card">
                        <h3>Order ID</h3>
                        <p>${order._id}</p>

                        <p><strong>Total:</strong> ₹${order.totalAmount}</p>

                        <p><strong>Items:</strong> ${order.products.length}</p>
                    </div>
                `;
            }

        });

        if (!found) {
            div.innerHTML = "<h2>No orders found.</h2>";
        }

    } catch (err) {

        console.error(err);

        alert("Unable to load orders.");
    }

}

getOrders();