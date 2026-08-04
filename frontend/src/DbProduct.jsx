import axios from 'axios'
import {useEffect, useState}  from "react"
import DbProductcard from './DbProductcard'

const DbProduct = () => {
  const[data,setData]=useState([])

  useEffect(()=>{
    axios
      .get("http://localhost:8000/getproduct")
      .then((res) => setData(res.data.data))
      .catch((error) => console.log(error));
  },[])

  

  return (
    <div>
      {
        data.map((value)=>{
            return(<DbProductcard product={value} key={value._id}/>)

        })
      }

    </div>
  )
}

export default DbProduct
