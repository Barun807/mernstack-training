import mongoose,{ Schema } from "mongoose";



const productSchema =new Schema({
    title:{
        type: String,
        required: true
    },
    price:{
        type:Number
    },
    description:{
        type:String
    },
    image:{
        type: String
    },
    /* isActive:{
        type:true,false 
    }*/
})
export const Product = mongoose.model("Product",productSchema)