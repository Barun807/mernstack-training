import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios'

const schema = z.object({
  email: z
    .string()
    .min(3, "Email must be at least 3 characters")
    .max(30, "Email must be at most 30 characters")
    .email("Invalid email format"),

  phone: z
    .string()
    .regex(/^\d{10}$/, "Number must be 10 digits"),

  fullName: z
    .string()
    .min(3, "Full name must be at least 3 characters")
    .max(50, "Full name must be at most 50 characters"),

  address: z
    .string()
    .min(2, "Address must be at least 2 characters")
    .max(50, "Address must be at most 50 characters"),
});


const UpdateUser = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
  resolver: zodResolver(schema),

});
const {id}=useParams()
const navigate = useNavigate()

useEffect(()=>{
    axios
      .get(`http://localhost:8000/getbyid/${id}`)
      .then((res) => {
        reset({
            email:res.data.user.email,
            phone:res.data.user.phone,
            address:res.data.user.address,
            fullName:res.data.user.fullName
        })
      })
      .catch((error) => console.log(error));
  },[id, reset])


  const onSubmit = async(data) => {
    try {
    // actual Api to submit
      const res = await axios.put(`http://localhost:8000/update/${id}`,data)

      console.log(data);
    

      alert( res.data.message || "User Updated Successfully");
      navigate("/admin/users");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col justify-center items-center h-screen w-full gap-4">
        
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          {...register("fullName", { required: "fullName is required" })}
          className="p-3 border-2 rounded"
        />
        {errors.fullName?.message && (
          <p className="text-red-500">{errors.fullName?.message}</p>
        )}


        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email", { required: "email is required" })}
          className="p-3 border-2 rounded"
        />
        {errors.email?.message && (
          <p className="text-red-500">{errors.email?.message}</p>
        )}




        <label>Address</label>
        <input
          type="text"
          placeholder="Enter your address"
          {...register("address", { required: "Address is required" })}
          className="p-3 border-2 rounded"
        />
        {errors.address?.message && (
          <p className="text-red-500">{errors.address?.message}</p>
        )}

        <label>Phone Number</label>
        <input
          type="text"
          placeholder="Enter your phone number"
          {...register("phone", {
            required: "Phone number is required",
          })}
          className="p-3 border-2 rounded"
        />
        {errors.phone?.message && (
          <p className="text-red-500">{errors.phone?.message}</p>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded"
          >
            Update
          </button>

          <Link to="/admin/users" className="text-blue-600 underline">
            Back to Users
          </Link>
        </div>
      </div>
    </form>
  );
};

export default UpdateUser;