const mongoose = require("mongoose");
const productSchema = new mongoose.Schema(
{

    name:{
        type:String,
        required:true
    },


    description:{
        type:String,
        required:true
    },


    price:{
        type:Number,
        required:true
    },


    oldPrice:{
        type:Number,
        default:0
    },


    discount:{
        type:Number,
        default:0
    },


    // Main image (for old products)
    image:{
        type:String
    },


    // Multiple images
    images:[
        {
            type:String
        }
    ],



    category:{
        type:String,
        required:true
    },


    subCategory:{
        type:String,
        default:""
    },


    brand:{
        type:String,
        default:"ShopNest"
    },



    specifications:{

        type:Object,

        default:{}

    },



    stock:{
        type:Number,
        default:0
    },



    rating:{
        type:Number,
        default:0
    },


    reviews:{
        type:Number,
        default:0
    }



},
{
    timestamps:true
}
);



module.exports = mongoose.model(
    "Product",
    productSchema
);