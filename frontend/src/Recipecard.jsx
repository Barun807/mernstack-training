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
          ⭐ {recipes.rating} ({recipes.reviewCount} reviews)
        </p>

      

      </div>
      
      


    </div>
  )
}

export default Recipecard
