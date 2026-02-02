import { useState } from "react";
import { banners } from "../Utils/CitiesData";

export default function CitiesCard() {
  const cities = banners[0].categories;
  const cities2 = banners[1].categories;
  
const [showFood, setShowFood] = useState(false);
const [showGrocery, setShowGrocery] = useState(false);

  const visibleCities = showFood ? cities : cities.slice(0, 11);
  const visibleCities1 = showGrocery ? cities2 : cities2.slice(0, 11);

  return (
    <div className="w-[80%] mx-auto mt-8">

      {/* TITLE */}
      <h2 className="text-2xl font-bold mb-6">
        Cities with food delivery
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

        {visibleCities.map((city, index) => (
          <a
            key={index}
            href={city.link}
            target="_blank"
            rel="noreferrer"
            className="border border-gray-300 rounded-2xl py-4 px-5
                       text-gray-700 text-[15px] font-medium text-center
                       hover:bg-gray-100 transition"
          >
            {city.text}
          </a>
        ))}

        {/* SHOW MORE CARD */}
        {!showFood && (
          <div
            onClick={() => setShowFood(true)}
            className="border border-gray-300 rounded-2xl py-4 px-5
                       flex justify-center items-center gap-2
                       text-orange-600 font-semibold cursor-pointer
                       hover:bg-gray-100 transition"
          >
            Show More
            <span className="text-lg">V</span>
          </div>
        )}

      </div>
      <div className="mt-5">
         {/* TITLE */}
      <h2 className="text-2xl font-bold mb-6">
        Cities with Grocery delivery
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

        {visibleCities1.map((city, index) => (
          <a
            key={index}
            href={city.link}
            target="_blank"
            rel="noreferrer"
            className="border border-gray-300 rounded-2xl py-4 px-5
                       text-gray-700 text-[15px] font-medium text-center
                       hover:bg-gray-100 transition"
          >
            {city.text}
          </a>
        ))}

        {/* SHOW MORE CARD */}
        {!showGrocery && (
          <div
            onClick={() => setShowGrocery(true)}
            className="border border-gray-300 rounded-2xl py-4 px-5
                       flex justify-center items-center gap-2
                       text-orange-600 font-semibold cursor-pointer
                       hover:bg-gray-100 transition"
          >
            Show More
            <span className="text-lg">V</span>
          </div>
        )}

      </div>
      </div>
    </div>
  );
}
