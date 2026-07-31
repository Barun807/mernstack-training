import axios from 'axios'
import {useEffect, useState}  from "react"
import DbProductcard from './DbProductcard'

const DbProduct = () => {
  const[data,setData]=useState([])

  const fetchdata = async()=>{

    try { 
        const res= await axios.get("http://localhost:8000/getproduct")

        setData(res.data.data)

        
    } catch (error) {
        
        console.log(error)
    }
  }

  useEffect(()=>{
   fetchdata()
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
