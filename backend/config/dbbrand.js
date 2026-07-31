import mongoose from "mongoose"
export const dbconnect = async()=> {
    try{
        await mongoose.connect("mongodb+srv://Tiktok:9821571708@cluster0.qls6lge.mongodb.net/backend")
        console.log("database connected successfully");

    }catch(error){
        console.log(error);
    }
}
