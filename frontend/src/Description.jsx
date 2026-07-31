const Description = ({ posts }) => {
  return (
    <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-200">

      {/* Top Gradient */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-6 text-white">
        <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
          Post #{posts.id}
        </span>

        <h2 className="text-2xl font-bold mt-4 line-clamp-2">
          {posts.title}
        </h2>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-gray-600 leading-7 line-clamp-3 mb-6">
          {posts.body}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">

          <div className="bg-red-50 rounded-2xl p-4 text-center hover:bg-red-100 transition">
            <p className="text-3xl">❤️</p>
            <p className="text-xl font-bold text-red-500">
              {posts.reactions.likes}
            </p>
            <p className="text-sm text-gray-500">Likes</p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-4 text-center hover:bg-blue-100 transition">
            <p className="text-3xl">👀</p>
            <p className="text-xl font-bold text-blue-500">
              {posts.views}
            </p>
            <p className="text-sm text-gray-500">Views</p>
          </div>

        </div>

        {/* Button */}
        <button className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300">
          Read More →
        </button>

      </div>
    </div>
  );
};

export default Description;



/* const Description = ({posts}) => {
  return (
    <div className="group w-64 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
        
        <p>{posts.id}</p>
        <p>{posts.title}</p>
        <p>{posts.reactions.likes}</p>
        <p>{posts.views}</p>
      
    </div>
  )
}

export default Description; */