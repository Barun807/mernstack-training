import {BrowserRouter, Routes, Route} from "react-router"
import Home from "./Home"
import Recipe from "./Recipe"
import Post from "./Post"
import Layout from "./Layout"
import User from "./User"
import Login from "./Login"
import Register from "./Register"
import DbProduct from "./DbProduct"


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
        </Routes>
      </BrowserRouter>
    
  )
}

export default App