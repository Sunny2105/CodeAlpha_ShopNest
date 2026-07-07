// =============================
// ShopNest Authentication
// =============================

const API = "http://localhost:5000/api/auth";

// =============================
// LOGIN
// =============================
async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please fill all fields.");
        return;
    }

    try {

        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await res.json();

        if (res.ok) {

            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.token);

            alert("Login Successful!");

            // Return to previous page if redirected
            const redirect = localStorage.getItem("redirectAfterLogin");

            if (redirect) {

                localStorage.removeItem("redirectAfterLogin");

                window.location.href = redirect;

            } else {

                window.location.href = "index.html";

            }

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error!");

    }

}

// =============================
// SIGNUP
// =============================
async function signup() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {

        alert("Please fill all fields.");

        return;
    }

    try {

        const res = await fetch(`${API}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await res.json();

        if (res.ok) {

            alert("Signup Successful! Please Login.");

            window.location.href = "login.html";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error!");

    }

}

// =============================
// CHECK LOGIN
// =============================
function checkLogin() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("Please login first.");

        localStorage.setItem("redirectAfterLogin", window.location.pathname.split("/").pop());

        window.location.href = "login.html";

    }

}

// =============================
// LOGOUT
// =============================
function logout() {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    alert("Logged out successfully!");

    window.location.href = "login.html";

}

// =============================
// SHOW USERNAME
// =============================
function showUser() {

    const user = JSON.parse(localStorage.getItem("user"));

    const username = document.getElementById("username");

    if (username) {

        if (user) {

            username.innerHTML = "👋 " + user.name;

        } else {

            username.innerHTML = "Guest";

        }

    }

}