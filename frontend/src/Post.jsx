import {useEffect,useState} from "react"
import axios from "axios"
import Description from "./Description"


const Post = () => {
    const [data, setData]=useState([])

    const fetchdata =async()=>{
        try{
            const res= await axios.get("https://dummyjson.com/posts")
            setData(res.data.posts)

        }catch(error){
            console.log(error);
        }
    }
    useEffect(()=>{
        fetchdata()
    },[])

  return ( 
        <div className="grid gap-6 p-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {
            data.map((value)=>{
                return(
                    <Description posts={value} key={value.id} />
                )
            })
        }
      
    </div>
  )
}

export default Post