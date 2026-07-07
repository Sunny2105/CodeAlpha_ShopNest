const Product = require("../models/Product");



// =========================
// ADD PRODUCT
// =========================

const addProduct = async (req, res) => {

    try {

        const product = await Product.create(req.body);


        res.status(201).json(product);


    } catch (err) {


        res.status(500).json({

            message: err.message

        });


    }

};







// =========================
// GET ALL PRODUCTS
// WITH SEARCH FILTER
// =========================


const getProducts = async (req, res) => {


    try {


        let query = {};



        // SEARCH BY NAME

        if(req.query.search){


            query.name = {

                $regex:req.query.search,

                $options:"i"

            };


        }





        // CATEGORY FILTER

        if(req.query.category){


            query.category =
            req.query.category;


        }







        // PRICE FILTER


        if(req.query.min && req.query.max){


            query.price = {


                $gte:Number(req.query.min),


                $lte:Number(req.query.max)


            };


        }






        const products = await Product.find(query);



        res.json(products);



    }


    catch(err){


        res.status(500).json({

            message:err.message

        });


    }


};









// =========================
// GET SINGLE PRODUCT
// PRODUCT DETAILS PAGE
// =========================


const getProductById = async(req,res)=>{


    try{


        const product = await Product.findById(
            req.params.id
        );



        if(!product){


            return res.status(404).json({

                message:"Product not found"

            });


        }



        res.json(product);



    }


    catch(err){


        res.status(500).json({

            message:err.message

        });


    }


};









// =========================
// ADD BULK PRODUCTS
// =========================


const addBulkProducts = async(req,res)=>{


    try{


        const products =
        await Product.insertMany(req.body);



        res.status(201).json({


            message:
            "Bulk products added successfully",


            count:
            products.length,


            products


        });



    }


    catch(err){


        res.status(500).json({

            message:err.message

        });


    }


};









// =========================
// EXPORTS
// =========================


module.exports = {


    addProduct,

    getProducts,

    getProductById,

    addBulkProducts


};