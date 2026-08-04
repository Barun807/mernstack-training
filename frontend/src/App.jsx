import {BrowserRouter, Routes, Route} from "react-router"
import Home from "./Home"
import Recipe from "./Recipe"
import Post from "./Post"
import Layout from "./Layout"
import User from "./User"
import Login from "./Login"
import Register from "./Register"
import DbProduct from "./DbProduct"
import AdminLayout from "./AdminComponent/AdminLayout"
import UserManagement from "./AdminComponent/UserManagement"
import ProductManagement from "./AdminComponent/ProductManagement"
import AddProduct from "./AdminComponent/AddProduct"
import UpdateUser from "./UpdateUser"

const App = () => {
  return (
    
      <BrowserRouter>
        <Routes>
          
            <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>} />
          
          <Route path="about" element={<Recipe />}/>
          <Route path="contact" element={<User/>}/>
          <Route path="Login" element={<Login/>}/>
          <Route path="ourproduct" element={<DbProduct/>}/>
          <Route path="Who" element={<Post/>}/>
          <Route path="Register" element={<Register/>}/>



          </Route>
        
            <Route path='/admin' element ={ <AdminLayout/>}>
            <Route index element= {<UserManagement/>}/>
            <Route path='users' element= {<UserManagement/>}/>
            <Route path='register' element ={<Register/>}/>
             <Route path="products" element={<ProductManagement />} />
             <Route path="addproduct" element={<AddProduct />} />
             <Route path='Update/:id' element ={<UpdateUser/>}/>

          </Route>
        </Routes>
      </BrowserRouter>
    
  )
}

export default App;