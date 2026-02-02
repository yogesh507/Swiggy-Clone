import { Link } from "react-router";

export default function RestCard({ restInfo }) {
  const {
    name,
    avgRating,
    cuisines,
    areaName,
    cloudinaryImageId,
    aggregatedDiscountInfoV3,
  } = restInfo.info;

  return (

    <Link to={"/city/delhi/"+restInfo.info.id}>
    
    <div className="cursor-pointer group text-xl">

      
      <div className="relative rounded-2xl overflow-hidden">
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`}
          alt={name}
          className="w-full h-[250px] object-cover transition-transform duration-300 group-hover:scale-105"
        />

        
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black/90 to-transparent"></div>

       
        {aggregatedDiscountInfoV3 && (
          <p className="absolute bottom-3 left-3 text-white text-xl font-extrabold tracking-wide">
            {aggregatedDiscountInfoV3.header}{" "}
            {aggregatedDiscountInfoV3.subHeader}
          </p>
        )}
      </div>

      <div className="mt-3">
        <h3 className="font-bold text-2xl truncate">{name}</h3>

        <p className="text-lg font-medium text-gray-700 mt-1">
          ⭐ {avgRating} • 30–40 mins
        </p>

        <p className="text-lg text-gray-500 truncate">
          {cuisines.join(", ")}
        </p>

        <p className="text-lg text-gray-500">{areaName}</p>
      </div>
    </div>
    </Link>
  );
}
