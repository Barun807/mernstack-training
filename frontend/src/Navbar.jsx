import { Link } from "react-router"
import "./App.css"



const Navbar = ({name}) => {
  return (
    <div className="text-red-900 flex bg-green-500 p-5 items-center justify-around h-14 w-full text-2x1 fixed z-10">
        <div>
            {name}
        </div>
      <div className=" flex gap-10">
       {/*  <a href="">Home</a> */}
        <Link to="/">Home</Link>
       {/*  <a href="">contact</a> */}
        <Link to="/contact">contact</Link>
       {/*  <a href="">about</a> */}
        <Link to="/about">about</Link>
        <Link to="/ourproduct">our product</Link>
        {/* <Link to="/who">who</Link> */}
        <Link to="/login">login</Link>
        <Link to="/register">Register</Link>
        
      </div>
    </div>
  )
}

export default Navbar