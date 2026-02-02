export default function MenuInfo({ restData }) {
  return (
    <div className="flex justify-between items-start py-6 border-b">

      {/* LEFT CONTENT */}
      <div className="w-[65%]">

        {/* Veg / Non-Veg + Bestseller */}
        <div className="flex items-center gap-2 mb-1">
          {restData?.isVeg === 1 ? (
            <span className="w-4 h-4 border border-green-600 flex items-center justify-center">
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
            </span>
          ) : (
            <span className="w-4 h-4 border border-red-600 flex items-center justify-center">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
            </span>
          )}

          {restData?.isBestseller && (
            <span className="text-orange-500 text-lg font-semibold">
              Bestseller
            </span>
          )}
        </div>

        {/* Name */}
        <p className="text-xl font-semibold text-gray-800">
          {restData?.name}
        </p>

        {/* Price */}
        <p className="text-gray-800 font-medium mt-1">
          ₹ {"defaultPrice" in restData
            ? restData.defaultPrice / 100
            : restData.price / 100}
        </p>

        {/* Rating */}
        {restData?.ratings?.aggregatedRating?.rating && (
          <p className="text-xl text-green-700 font-medium mt-1">
            {restData.ratings.aggregatedRating.rating}
            <span className="text-gray-500 ml-1">
              ({restData.ratings.aggregatedRating.ratingCountV2})
            </span>
          </p>
        )}

        {/* Description */}
        <p className="text-xl text-gray-500 mt-2 leading-6 line-clamp-2">
          {restData?.description}
        </p>
      </div>

      {/* RIGHT IMAGE + ADD */}
      <div className="w-[175px] relative flex flex-col items-center">
        <img
          className="w-full h-[180px] rounded-xl object-cover"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            restData?.imageId
          }
          alt={restData?.name}
        />

        <button className="absolute -bottom-1 bg-white text-green-600 font-bold px-8 py-1 rounded-lg shadow-md border">
          ADD
        </button>

        <p className="text-sm text-gray-400 mt-6">
          Customisable
        </p>
      </div>
    </div>
  );
}
