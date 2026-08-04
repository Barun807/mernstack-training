import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { Trash2 , SquarePen} from "lucide-react";

const UserManagement = () => {
  const [data, setData] = useState([]);

  const fetchUser = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:8000/getuser");
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

 
  const deleteUser = async(id)=>{
    try {
      
      const res = await axios.delete(`http://localhost:8000/delete/${id}`)
      fetchUser()
      alert(res.data.message || "user deleted successfully")
    } catch (error) {
      console.log(error);

    }
    }
  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">User Management</h2>

          <Link
            to="/admin/register"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add User
          </Link>
        </div>

        <table className="w-full border border-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="border px-4 py-2">SN</th>
              <th className="border px-4 py-2">Full Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Phone</th>
              <th className="border px-4 py-2">Address</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((value, index) => (
              <tr key={value._id}>
                <td className="border px-4 py-2">{index + 1}</td>
                <td className="border px-4 py-2">{value.fullName}</td>
                <td className="border px-4 py-2">{value.email}</td>
                <td className="border px-4 py-2">{value.phone}</td>
                <td className="border px-4 py-2">{value.address}</td>
                <td className="border px-4 py-2">
                  <button onClick={()=>{deleteUser(value._id)}}> 
                    <Trash2 size={20} className="text-red-600 hover:text-red-800"/>
                  </button>
                  <Link to = {`/admin/Update/${value._id}`}><SquarePen className="text-green-500"/></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;