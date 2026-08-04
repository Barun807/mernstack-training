const DbProductcard = ({product}) => {
  return (
    <div className="group w-80 bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 ">
     <img src={product.image} alt=''/>
     <p>{product.title}</p>
     <p>{product.description}</p>
     <p>{product.price}</p>
    </div>
  )
}

export default DbProductcard
