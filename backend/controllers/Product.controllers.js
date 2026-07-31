import { Product } from "../models/Product.model.js"

export const addProduct= async(req,res)=>{
    try {
        //receive from client 
        const {image,title,description,price}=req.body
        
        if(!image || !title ||!description || !price ){
            return res.status(400).json({
                message:"something is missing",

            })
        }

        
        const productdata= await Product.create({
            image,
            title,
            description,
            price,
            
        })
        if(!productdata){
            return res.status(400).json({
                message:"failed to create products"
            })
            
        }
        res.status(200).json({
            message:"products added successfully",
            data:productdata
        })
    } catch (error) {
        console.log(error);
    }
}
export const getproducts = async(req,res)=> {
    try {
        const productdata =  await Product.find()
        res.status(200).json({
            data:productdata
        })

    } catch (error) {
        console.log(error);

    }
}
