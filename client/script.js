const productsDiv = document.getElementById("products");

let allProducts = [];

// =========================
// LOAD PRODUCTS
// =========================

async function getProducts() {

    try {

        const res = await fetch("http://localhost:5000/api/products");

        if (!res.ok) {
            throw new Error("Failed to load products");
        }

        allProducts = await res.json();

        productsDiv.innerHTML = "";

        allProducts.forEach(product => {

            productsDiv.innerHTML += `

            <div class="card" onclick="openProduct('${product._id}')">

                <div class="image-box">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="card-body">

                    <h2>${product.name}</h2>

                    <p>${(product.description || "").substring(0,80)}...</p>

                    <div class="price-row">

                        <h3>₹${product.price}</h3>

                        <span class="stock">In Stock</span>

                    </div>

                    <button
                        onclick="event.stopPropagation();addToCart('${product._id}')">

                        Add To Cart

                    </button>

                </div>

            </div>

            `;

        });

    }
    catch(err){

        console.error(err);

    }

}

getProducts();



// =========================
// OPEN PRODUCT
// =========================

function openProduct(id){

    window.location.href = `product.html?id=${id}`;

}



// =========================
// ADD TO CART
// =========================

function addToCart(id){

    const product = allProducts.find(p => p._id === id);

    if(!product){

        alert("Product not found");

        return;

    }

    // Read cart
    let cart;

    try{

        cart = JSON.parse(localStorage.getItem("cart"));

    }catch{

        cart = [];

    }

    if(!Array.isArray(cart)){

        cart = [];

    }

    // Check existing product

    const existing = cart.find(item => item.productId === product._id);

    if(existing){

        existing.quantity += 1;

    }

    else{

        cart.push({

            productId: product._id,

            name: product.name,

            price: product.price,

            image: product.image,

            description: product.description,

            quantity: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert("✅ Added To Cart");

}



// =========================
// FILTERS
// =========================

function applyFilters(){

    const search =
        document.getElementById("searchBox").value.toLowerCase();

    const category =
        document.getElementById("category").value;

    const min =
        Number(document.getElementById("minPrice").value) || 0;

    const max =
        Number(document.getElementById("maxPrice").value) || Number.MAX_VALUE;

    const filtered = allProducts.filter(product => {

        return (

            product.name.toLowerCase().includes(search)

            &&

            (category === "" || product.category === category)

            &&

            product.price >= min

            &&

            product.price <= max

        );

    });

    productsDiv.innerHTML = "";

    filtered.forEach(product => {

        productsDiv.innerHTML += `

        <div class="card" onclick="openProduct('${product._id}')">

            <div class="image-box">

                <img src="${product.image}" alt="${product.name}">

            </div>

            <div class="card-body">

                <h2>${product.name}</h2>

                <p>${(product.description || "").substring(0,80)}...</p>

                <div class="price-row">

                    <h3>₹${product.price}</h3>

                    <span class="stock">In Stock</span>

                </div>

                <button
                    onclick="event.stopPropagation();addToCart('${product._id}')">

                    Add To Cart

                </button>

            </div>

        </div>

        `;

    });

}



// =========================
// USER
// =========================

function showUser(){

    const user = JSON.parse(localStorage.getItem("user"));

    const username = document.getElementById("username");

    if(!username) return;

    username.innerText = user ? "👋 " + user.name : "Guest";

}

showUser();