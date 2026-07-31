
import Card from "./Card"
import Hero from "./Hero"
import Navbar from "./Navbar"
import Recipe from "./Recipe"
import Teststate from "./Teststate"


const Home = () => {
const products = [{
  id:1,
  image:"https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2026/Gaming_26/Fuji_Gaming_SingleImageCard_C._SY608_CB762596570_.jpg",
  title:"product1",
  rating:"5 star",
  price:1200
  },
  {
    id:2,
    image:"https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2026/BTS2026/Fuji_SingleImageCard_BTS_SH26_2x._SY608_CB788455970_.jpg",
    title:"product2",
    rating:"0 rating",
    price:120
  },
  {
    id:3,
    image:"https://m.media-amazon.com/images/I/313wAT6Iy2L._SY320_.jpg",
    title:"product3",
    rating:"4 rating",
    price:1199
  }
]

  return (
    <div>
      <Navbar name={name}/>
      <Hero/>
    {/* <Card/> */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {
      products.map((value)=>{
        return(
          <Card  key={value.id} product={value} />

        )
      })
    }
    </div>
    <Teststate/>
    <Recipe/>
    </div>

    
  )
}
export default Home