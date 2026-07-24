import React from 'react'
import Recipecard from './Recipecard';
import {useEffect,useState} from "react";
import axios from 'axios';

const Recipe = () => {
    const [data,setData]= useState([])
    const [loading,setLoading]=useState(true)
    const [search,setSearch]=useState("")

    //steps2: function to fetch data
    // try and catch
    // async and await

    const fetchdata = async()=>{
try {
    const res= await axios.get("https://dummyjson.com/recipes")
    setData(res.data.recipes)
    
} catch (error) {
    console.log(error);
    
}
finally{
setLoading(false)

}
    }
    // step3 ; useEffect is fetch data
    useEffect(()=>{
    fetchdata()
    },[])


    
    if (loading){
        return<h1 className="text-5xl flex h-screen items centre justify-centre bg-red-600"></h1>
    }

    const filteredata = data.filter((value) => value.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
        <input type="text" placeholder="search your food" className="p-4" m-6 border-2 value = {search} onChange={(e)=> setSearch(e.bubbles.target.value)}/>
    
    <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
        {
            filteredata.map((value)=>{
                return(
             <Recipecard key={value.id} recipes={value} />    
                         
                )
            })



        }
      
    </div>
    </div>
  )
}

export default Recipe
