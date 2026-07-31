import mongoose, { Schema } from "mongoose";

const userSchema =new Schema({
    email:{
        type: String,
        required: true
    },
    phone:{
        type:Number
    },
    address:{
        type:String
    },
    fullName:{
        type: String
    },
    /* isActive:{
        type:true,false 
    }*/
})
export const User = mongoose.model("User",userSchema)