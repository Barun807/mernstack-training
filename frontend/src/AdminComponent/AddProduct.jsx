import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

const schema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be at most 50 characters"),

  price: z
    .string()
    .refine((value) => !isNaN(Number(value)) && Number(value) > 0, "Price must be a positive number"),

  description: z
    .string()
    .min(5, "Description must be at least 5 characters")
    .max(200, "Description must be at most 200 characters"),

  image: z.string().url("Please provide a valid image URL"),
});

const AddProduct = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, price: Number(data.price) };
      const res = await axios.post("http://localhost:8000/create", payload);

      alert(res.data.message || "Product Added Successfully");
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col justify-center items-center h-screen w-full gap-4">
        <h2 className="text-2xl font-bold">Add Product</h2>

        <label>Title</label>
        <input
          type="text"
          placeholder="Enter product title"
          {...register("title")}
          className="p-3 border-2 rounded"
        />
        {errors.title?.message && (
          <p className="text-red-500">{errors.title.message}</p>
        )}

        <label>Price</label>
        <input
          type="text"
          placeholder="Enter product price"
          {...register("price")}
          className="p-3 border-2 rounded"
        />
        {errors.price?.message && (
          <p className="text-red-500">{errors.price.message}</p>
        )}

        <label>Description</label>
        <input
          type="text"
          placeholder="Enter product description"
          {...register("description")}
          className="p-3 border-2 rounded"
        />
        {errors.description?.message && (
          <p className="text-red-500">{errors.description.message}</p>
        )}

        <label>Image URL</label>
        <input
          type="text"
          placeholder="Enter image URL"
          {...register("image")}
          className="p-3 border-2 rounded"
        />
        {errors.image?.message && (
          <p className="text-red-500">{errors.image.message}</p>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded"
          >
            Add Product
          </button>

          <Link to="/admin/products" className="text-blue-600 underline">
            Back to Products
          </Link>
        </div>
      </div>
    </form>
  );
};

export default AddProduct;
