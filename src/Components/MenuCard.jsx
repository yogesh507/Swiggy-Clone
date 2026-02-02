import MenuInfo from "./MenuInfo";
import { useState } from "react";

export default function MenuCard({ menuItems , foodselected }) {
  const [open, setOpen] = useState(true);


  if ("categories" in menuItems) {
    return (
      <div className="mb-10">
        {menuItems?.categories?.map((items) => (
          <MenuCard key={items?.title} menuItems={items} foodselected={foodselected}></MenuCard>
        ))}
      </div>
    );
  }
  
  if(foodselected==='veg'){
    return(
      <>
      <div className="mb-10">
        {/* Category Title */}
        <div
          className="flex justify-between items-center mb-4 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <p className="text-xl font-bold">
            {menuItems?.title} ({menuItems?.itemCards?.length})
          </p>
          <div>
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              className={`transition-transform duration-100 ${
                open ? "rotate-180" : "rotate-0"
              }`}
            >
              <path
                d="M7 10l5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Items */}
        {open && (
          <div>
            {menuItems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((item) => (
              <MenuInfo key={item.card.info.id} restData={item.card.info} />
            ))}
          </div>
        )}
        <div className="h-3 bg-gray-300 mt-1 mb-1"></div>
      </div>
      </>
    )
  }

  if(foodselected==='nonveg'){
    return(
      <>
      <div className="mb-10">
        {/* Category Title */}
        <div
          className="flex justify-between items-center mb-4 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <p className="text-xl font-bold">
            {menuItems?.title} ({menuItems?.itemCards?.length})
          </p>
          <div>
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              className={`transition-transform duration-100 ${
                open ? "rotate-180" : "rotate-0"
              }`}
            >
              <path
                d="M7 10l5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Items */}
        {open && (
          <div>
            {menuItems?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info)).map((item) => (
              <MenuInfo key={item.card.info.id} restData={item.card.info} />
            ))}
          </div>
        )}
        <div className="h-3 bg-gray-300 mt-1 mb-1"></div>
      </div>
      </>
    )
  }

 
  return (
      <div className="mb-10">
        {/* Category Title */}
        <div
          className="flex justify-between items-center mb-4 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <p className="text-xl font-bold">
            {menuItems?.title} ({menuItems?.itemCards?.length})
          </p>
          <div>
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              className={`transition-transform duration-100 ${
                open ? "rotate-180" : "rotate-0"
              }`}
            >
              <path
                d="M7 10l5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Items */}
        {open && (
          <div>
            {menuItems?.itemCards?.map((item) => (
              <MenuInfo key={item.card.info.id} restData={item.card.info} />
            ))}
          </div>
        )}
        <div className="h-3 bg-gray-300 mt-1 mb-1"></div>
      </div>
    
  );
}
