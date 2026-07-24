import React from 'react'

const Card = ({ product }) => {
  return (
    <div className="w-53 flex hover:-translate-y-2 transition flex-col gap-2 shadow-2xl border rounded-lg p-2">
      <img src={product.image} alt="" />
      <div className="h-48 w-full object-cover rounded"/>
      <p>{product.title}</p>
      <p>{product.rating}</p>
      <p className="text-red-500">Rs{product.price}</p>
    </div>
  )
}

export default Card