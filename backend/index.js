import express from "express"
import { dbconnect } from "./config/db.js"
import dns from "dns"
import { deleteUser, getUser, updateUser, userRegister } from "./controllers/User.controllers.js"
import { addProduct, getproducts } from "./controllers/Product.controllers.js"
import cors from "cors"
const app=express()

app.use(express.json())
app.use(cors())
// const port =8000


dns.setServers(["8.8.8.8"])
dbconnect();

app.get("/",(req,res)=>{
    res.send("ma LCC ko don ho")
})

app.post("/register", userRegister)
app.get('/getuser',getUser)
app.put('/update/:id',updateUser)
app.delete('/delete/:id',deleteUser)

app.post('/create',addProduct)
app.get('/getproduct',getproducts)





app.get("/products", (req,res)=>{
    res.send([{
        id:1,
        name:"HERO DEEPAK Sir",
        post:"pm"
    },
{
    id:2,
        name:"Lucky Raja",
        post:"hm"
}])
})

app.listen(8000,()=>{
    console.log("server running in port 8000");
})