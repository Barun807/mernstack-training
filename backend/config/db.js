import mongoose from "mongoose"
export const dbconnect = async()=> {
    try{
        await mongoose.connect("mongodb+srv://liarbad932_db_user:9707021779@cluster0.qls6lge.mongodb.net/Rahul")
        console.log("database connected successfully");

    }catch(error){
        console.log(error);
    }
}
