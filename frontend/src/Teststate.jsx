import { useEffect, useState } from "react";
import axios from "axios";
import Apicard from "./Apicard";

const Teststate = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setData(res.data.products))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="min-h-screen grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {data.map((value) => (
        <Apicard products={value} key={value.id} />
      ))}
    </div>
  );
};

export default Teststate;