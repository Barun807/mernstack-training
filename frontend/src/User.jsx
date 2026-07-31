import {useEffect, useState} from "react"
import axios from "axios"
import Detail from "./Detail"

//api login- axiom

const User = () => {
  const [data, setData]= useState([])
  const fetchdata =async() => {
    try {
      const res= await axios.get("https://dummyjson.com/users")
      setData(res.data.users)

    }catch(error){
      console.get(error);
    }
  }
  useEffect(()=>{
    fetchdata()
  },[])

  return (
    <div className="grid gap-6 p-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {
        data.map((value)=>{
          return(
            <Detail users={value} key={value.id} />
          )
        })
      }
      
    </div>
  )
}

export default User