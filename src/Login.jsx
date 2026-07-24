import { Link } from "react-router";
const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <form className='flex flex-col gap-4 shadow-2xl bg-amber-50 p-10'>
      <label>Email</label>
      <input type="text" placeholder="enter your email" className="p-4 border-2"/>
      <label>password</label>
      <input type="password" placeholder='enter your password' className='p-4 border-2'/>
      <label>Address</label>
      <input type="text" placeholder="enter your address" className="p-4 border-2"/>
      <label>Phone Number</label>
      <input type="text" placeholder="enter your number" className="p-4 border-2"/>

      <div>
        <button className="bg-blue-600 p-4">Login</button>
        <Link to="/register" >register</Link>
      </div>
  </form>
  </div>
  )
}

export default Login;