import { dineoutRestaurants } from "../Utils/RestaurantData";
import RestaurantCard from "./DineCard";
import { useRef } from "react";

export default function ReastaurantOption() {
  const sliderRef = useRef(null);

  const slideLeft = () => {
    if (!sliderRef.current) return;  
    sliderRef.current.scrollBy({
      left: -sliderRef.current.offsetWidth / 4,
      behavior: "smooth",
    });
  };

  const slideRight = () => {
    if (!sliderRef.current) return;  
    sliderRef.current.scrollBy({
      left: sliderRef.current.offsetWidth / 4,
      behavior: "smooth",
    });
  };
  return (
    <>
      <div className="w-[80%] mx-auto pt-35 justify-center ">
        {/* Title + Arrows */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">
            Discover best restaurants on Dineout
          </h2>

          <div className="flex gap-3 ">
            <button
              onClick={slideLeft}
              className="w-12 h-12 rounded-full bg-gray-200 hover:bg-gray-400 text-2xl flex items-center justify-center"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 21 21"
                fill="none"
                className="rotate-180"
              >
                <path
                  d="M12.634 3.45a1 1 0 0 0-1.365 1.462l4.827 4.506c.238.221.44.41.614.577H2.996a1 1 0 0 0 0 2h13.777c-.186.18-.41.39-.677.64l-4.769 4.45a1 1 0 0 0 1.365 1.462l4.817-4.495c.546-.51 1.03-.96 1.367-1.376.365-.449.664-.979.664-1.65 0-.672-.299-1.201-.664-1.65-.338-.415-.821-.866-1.367-1.376z"
                  fill="#000"
                />
              </svg>
            </button>
            <button
              onClick={slideRight}
              className="w-12 h-12 rounded-full bg-gray-200 hover:bg-gray-400 text-2xl flex items-center justify-center"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 21 21"
                fill="none"
                aria-label="arrow-icon"
              >
                <path
                  d="M12.634 3.45a1 1 0 0 0-1.365 1.462l4.827 4.506c.238.221.44.41.614.577H2.996a1 1 0 0 0 0 2h13.777c-.186.18-.41.39-.677.64l-4.769 4.45a1 1 0 0 0 1.365 1.462l4.817-4.495c.546-.51 1.03-.96 1.367-1.376.365-.449.664-.979.664-1.65 0-.672-.299-1.201-.664-1.65-.338-.415-.821-.866-1.367-1.376z"
                  fill="#000000"
                  fillOpacity="0.92"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider Container */}
        <div className="overflow-hidden flex justify-center">
          {/* Grid Slider */}
          <div  ref={sliderRef} className="grid grid-flow-col auto-cols-[270px] gap-45 overflow-x-auto no-scrollbar">
            {dineoutRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.info.id}
                restaurantData={restaurant}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
