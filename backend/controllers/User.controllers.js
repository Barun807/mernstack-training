import { User } from "../models/User.model.js";


 export const userRegister = async(req,res) =>{
    try {
        const {email,phone,address,fullName} = req.body
            
        if(!email || !phone || !address || !fullName){
            return res.status(400).json({
                            message:"something id missing"

            })
        }

        const userdata = await User.create({
            email,
            phone,
            address,
            fullName
        })

        res.status(200).json({
            message:" user created successfully",
            data: userdata

        })


    } catch (error) {
        console.log(error);
        
    }
}
export const getUser =async(req,res)=> {
    try {
        const userdata = await User.find()
        res.status(200).json({
            message:"user fetch successfully",
            data:userdata

        })
    } catch (error) {
        console.log(error)
    }
}
export const updateUser = async (req,res) =>{
    try {
        // updating data by id
        // params url bata pathaune ho

        const {id}= req.params
        const {email,phone,address,fullName} =req.body
        const userdata = await User.findByIdAndUpdate(
           
            id,{
                email,
                phone,
                address,
                fullName
            },
            {
                new:true
            }
        )
        
        if(!userdata){
         return   res.status(400).json({
                message:"user not found"
                
            })
        }
res.status (200).json({
   message:"user update successfully",
    data:userdata
})
    } catch (error) {
        console.log(error);
        
    }


}


export const deleteUser = async (req,res) =>{
    try {
        // updating data by id
        // params url bata pathaune ho

        const {id}= req.params
        // const {email,phone,address,fullName} =req.body
        const userdata = await User.findByIdAndDelete(id)
        
        if(!userdata){
         return res.status(400).json({
                message:"user not found"
                
            })
        }
res.status(200).json({
   message:"user deleted successfully",
    data:userdata
})
    } catch (error) {
        console.log(error);
        
    }


}

