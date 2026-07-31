const KhanaCard = ({ recipes }) => {
  return (
    <div className="group w-80 bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 ">

      {/* Image Section */}
      <div className="relative h-60 overflow-hidden mt-20">

        <img
          src={recipes.image}
          alt={recipes.name}
          className="
            w-full h-full object-cover
            group-hover:scale-110
            transition-transform duration-700
          "
        />


        {/* Dark Gradient */}
        <div className="absolute inset-0 from-black/50 via-transparent to-transparent" />


        {/* Rating */}
        <div className="
          absolute top-4 right-4
          bg-white/90 backdrop-blur-md
          px-3 py-1
          rounded-full
          text-sm font-semibold
          shadow-md
        ">
          ⭐ {recipes.rating}
        </div>


        {/* Calories */}
        <div className="
          absolute bottom-4 left-4
          bg-orange-500 text-white
          px-4 py-1
          rounded-full
          text-sm font-medium
        ">
          🔥 {recipes.caloriesPerServing} kcal
        </div>

      </div>



      {/* Content */}
      <div className="p-5 space-y-3">


        <h2 className="
          text-xl 
          font-bold 
          text-gray-800
          line-clamp-1
        ">
          {recipes.name || "Delicious Recipe"}
        </h2>



        <p className="
          text-gray-500
          text-sm
          leading-relaxed
          line-clamp-3
        ">
          {recipes.instructions}
        </p>



        {/* Footer */}
        <div className="
          flex 
          items-center 
          justify-between
          pt-3
        ">


          <span className="text-orange-600 font-bold text-lg">
            ⭐ {recipes.rating}
          </span>


          <button
            className="
            bg-black
            text-white
            px-5
            py-2
            rounded-full
            text-sm
            font-semibold
            hover:bg-orange-500
            transition
            duration-300
            "
          >
            View Recipe
          </button>


        </div>


      </div>

    </div>
  );
};
export default KhanaCard;




/* 

const KhanaCard = ({recipes}) => {
  return (
    <div className="group w-64 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
      <img src={recipes.image} alt="" />
      <p>{recipes.caloriesPerServing}</p>
      <p>{recipes.instructions}</p>
      <p>{recipes.rating}</p>
    </div>
  )
}
  
export default KhanaCard  */