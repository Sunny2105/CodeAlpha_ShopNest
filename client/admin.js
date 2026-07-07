async function addProduct() {

    let product = {
        name: document.getElementById("name").value,
        price: document.getElementById("price").value,
        image: document.getElementById("image").value,
        description: document.getElementById("description").value,
        category: document.getElementById("category").value
    };

    const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    const data = await res.json();

    alert("Product Added Successfully!");

    console.log(data);
}