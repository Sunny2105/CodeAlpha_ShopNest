// ================= PRODUCT DETAILS JS =================


// Get product id from URL

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");



// Elements

const productImage = document.getElementById("main-image");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productCategory = document.getElementById("product-category");
const productDescription = document.getElementById("product-description");

const thumbnails = document.getElementById("thumbnail-container");

const specificationBox =
document.getElementById("specifications");

const sizeContainer =
document.getElementById("size-container");



// Global product

let currentProduct = null;

let quantity = 1;

let selectedSize = "";



// ================= FETCH PRODUCT =================


async function loadProduct(){

    try{

        const response = await fetch(
            `http://localhost:5000/api/products/${productId}`
        );


        const product = await response.json();


        currentProduct = product;



        // Main Details


        productName.innerText =
        product.name;


        productPrice.innerText =
        `₹${product.price}`;


        productCategory.innerText =
        product.category;



        productDescription.innerText =
        product.description || 
        "No description available";




        // Main Image


        if(product.images && product.images.length > 0){

            productImage.src =
            product.images[0];


            loadThumbnails(product.images);

        }

        else if(product.image){

            productImage.src =
            product.image;

        }




        // Specifications


        loadSpecifications(
            product.specifications
        );




        // Sizes only for clothing/shoes


        loadSizes(
            product.specifications
        );


    }


    catch(error){

        console.log(
            "Product loading error:",
            error
        );

    }


}



loadProduct();






// ================= IMAGE THUMBNAILS =================


function loadThumbnails(images){


    thumbnails.innerHTML="";


    images.forEach(img=>{


        const image =
        document.createElement("img");


        image.src = img;


        image.onclick=()=>{

            productImage.src = img;

        };


        thumbnails.appendChild(image);


    });


}






// ================= SPECIFICATIONS =================



function loadSpecifications(specs){


    if(!specificationBox || !specs)
        return;



    specificationBox.innerHTML="";



    Object.entries(specs)
    .forEach(([key,value])=>{


        if(value){


            specificationBox.innerHTML += `

            <div class="spec-item">

                <h4>
                ${key}
                </h4>

                <p>
                ${value}
                </p>


            </div>

            `;


        }


    });


}






// ================= SIZE SYSTEM =================



function loadSizes(specs){


    if(!sizeContainer)
        return;



    sizeContainer.innerHTML="";



    if(
        specs &&
        specs.size
    ){


        let sizes =
        specs.size.split(",");



        sizes.forEach(size=>{


            sizeContainer.innerHTML += `

            <button 
            class="size-btn"
            onclick="selectSize('${size}',this)">
            ${size}
            </button>

            `;


        });


    }


    else{


        sizeContainer.style.display="none";


    }



}








// ================= QUANTITY =================



function increaseQty(){


    quantity++;


    document.getElementById("quantity")
    .innerText = quantity;


}



function decreaseQty(){


    if(quantity>1){

        quantity--;

    }


    document.getElementById("quantity")
    .innerText = quantity;


}








// ================= SIZE SELECT =================



function selectSize(size,button){


    selectedSize=size;



    document
    .querySelectorAll(".size-btn")
    .forEach(btn=>{

        btn.classList.remove("active");

    });



    button.classList.add("active");


}








// ================= ADD TO CART =================

// ================= ADD TO CART =================

function addToCart() {

    if (!currentProduct) {
        alert("Product not loaded");
        return;
    }

    // Require size only if product has sizes
    if (
        currentProduct.specifications &&
        currentProduct.specifications.size &&
        !selectedSize
    ) {
        alert("Please select a size");
        return;
    }

    // Read existing cart
    let cart = JSON.parse(localStorage.getItem("cart"));

    // If cart is not an array, reset it
    if (!Array.isArray(cart)) {
        cart = [];
    }

    // Check if product already exists
    const existing = cart.find(item =>
        item.productId === currentProduct._id &&
        item.size === (selectedSize || null)
    );

    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({

            productId: currentProduct._id,

            name: currentProduct.name,

            price: currentProduct.price,

            image:
                currentProduct.images &&
                currentProduct.images.length > 0
                    ? currentProduct.images[0]
                    : currentProduct.image,

            description: currentProduct.description,

            quantity: quantity,

            size: selectedSize || null

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("✅ Product added to cart");
}



// ================= BUY NOW =================

function buyNow() {

    addToCart();

    window.location.href = "cart.html";

}

loadProduct();

window.addToCart = addToCart;
window.buyNow = buyNow;
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.selectSize = selectSize;

