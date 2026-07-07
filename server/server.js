require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");


// Routes

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");



const app = express();



// ================= DATABASE =================

connectDB();



// ================= MIDDLEWARE =================


app.use(
    cors({
        origin: "*"
    })
);


app.use(express.json());


// Images folder access

app.use(
    "/uploads",
    express.static("uploads")
);




// ================= ROUTES =================


app.use(
    "/api/auth",
    authRoutes
);


app.use(
    "/api/products",
    productRoutes
);


app.use(
    "/api/orders",
    orderRoutes
);





// ================= TEST ROUTE =================


app.get("/", (req,res)=>{

    res.json({

        success:true,

        message:"ShopNest API Running"

    });

});






// ================= ERROR HANDLER =================


app.use((err,req,res,next)=>{


    console.log(err);


    res.status(500).json({

        success:false,

        message:"Internal Server Error",

        error:err.message

    });


});






// ================= SERVER =================


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{


    console.log(
        `Server running on port ${PORT}`
    );


});