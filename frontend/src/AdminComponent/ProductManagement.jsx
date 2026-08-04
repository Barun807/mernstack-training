import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Trash2, Pencil } from "lucide-react";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    axios
      .get("http://localhost:8000/getproduct")
      .then((res) => setProducts(res.data.data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8000/product/delete/${id}`);
      alert(res.data.message || "Product deleted successfully");
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white shadow-lg rounded-lg p-5">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">Product Management</h2>

          <Link
            to="/admin/addproduct"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Product
          </Link>
        </div>

        <table className="w-full border border-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="border px-4 py-2">SN</th>
              <th className="border px-4 py-2">Product Name</th>
              <th className="border px-4 py-2">Price</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Image</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={product._id}>
                <td className="border px-4 py-2">{index + 1}</td>

                <td className="border px-4 py-2">
                  {product.title}
                </td>

                <td className="border px-4 py-2">
                  Rs. {product.price}
                </td>

                <td className="border px-4 py-2">
                  {product.description}
                </td>

                <td className="border px-4 py-2">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                <td className="border px-4 py-2">
                  <div className="flex gap-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Pencil size={20} />
                    </button>

                    <button className="text-red-600 hover:text-red-800" onClick={() => deleteProduct(product._id)}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-5">
                  No Products Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManagement;
