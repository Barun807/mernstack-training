import React from 'react'

const DbProductcard = ({products}) => {
  return (
    <div className="group w-80 bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 ">
     <img src={products.image} alt=''/>
     <p>{products.title}</p>
     <p>{products.description}</p>
     <p>{products.price}</p>
     <p>{products.discount}</p>
    </div>
  )
}

export default DbProductcard
