import React from 'react'

const Recipecard = ({recipes}) => {

  return (
    <div>
      <img
        src={recipes.image}
        alt={recipes.title}
        className="card-image"
      />

      <div className="card-content">
        <h3 className="card-title">{recipes.name}</h3>

        <p className="card-rating">
          ⭐ {recipes.rating?.rate} ({recipes.rating?.count} reviews)
        </p>

      

      </div>
      
      


    </div>
  )
}

export default Recipecard
