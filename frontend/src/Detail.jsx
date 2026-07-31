const Detail = ({ users }) => {
  return (
    <div className="group w-80 bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">

      {/* Header */}
      <div className="h-24 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

      {/* Profile Image */}
      <div className="flex justify-center -mt-14">
        <img
          src={users.image}
          alt={users.firstName}
          className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* User Info */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {users.firstName}
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          User ID: #{users.id}
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-3 mt-5">
          <div className="bg-indigo-50 px-4 py-2 rounded-xl">
            <p className="text-xs text-gray-500">Age</p>
            <p className="font-semibold text-indigo-600">{users.age}</p>
          </div>

          <div className="bg-pink-50 px-4 py-2 rounded-xl">
            <p className="text-xs text-gray-500">Gender</p>
            <p className="font-semibold text-pink-600 capitalize">
              {users.gender}
            </p>
          </div>
        </div>

        {/* Button */}
        <button
          className="mt-6 w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition duration-300"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default Detail;
/* 
const Detail = ({users}) => {
  return (
    <div className="group w-64 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
        <img src={users.image} alt="" />
        <p>{users.id}</p>
        <p>{users.firstName}</p>
        <p>{users.age}</p>
        <p>{users.gender}</p>
      
    </div>
  )
}

export default Detail  */