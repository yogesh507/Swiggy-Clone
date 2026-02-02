import { useParams } from "react-router";
import { useState,useEffect } from "react";
import MenuCard from "./MenuCard";

export default function RestaurantMenu(){

    let {id} = useParams();
    console.log(id);

    const [restData, setRestData] = useState([]);
      const [selected,setSelected] = useState(null);
      useEffect(() => {
        async function fetchData() {
          const proxyServer = "https://cors-anywhere.herokuapp.com/";
          const swiggyApi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            //`https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.717&lng=75.8337&is-seo-homepage-enabled=true&restaurantId=${id}`;
    
          const response = await fetch(proxyServer + swiggyApi);
          const data = await response.json();
          const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
          const filterData = tempData.filter((items)=> 'title' in items?.card?.card);
          setRestData(filterData
            //data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
          );
        }
        fetchData();
        
      }, []);

        console.log(restData);

      return(
        <div>
          <input placeholder=" Search For Dishes"></input>
        <div>
           <div className="w-[70%] flex gap-4 mt-15 ml-[27%]">
  
  {/* Veg Button */}
  <button className={`w-30 h-10 flex items-center justify-center  border-gray-500 rounded-xl ${selected==="veg"?"bg-green-900" : "bg-gray-200"}`} onClick={()=>setSelected(selected==='veg'?null:'veg')}>
    <svg
      width="24"
      height="24"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="4"
        ry="4"
        fill="none"
        stroke="#0f9d58"
        strokeWidth="4"
      />
      <circle cx="32" cy="32" r="12" fill="#0f9d58" />
    </svg>
  </button>

  {/* Non-Veg Button */}
  <button className={`w-30 h-10 flex items-center justify-center border-gray-500 rounded-xl ${selected==="nonveg"?"bg-red-950" : "bg-gray-200"}`} onClick={()=>setSelected(selected==='nonveg'?null:'nonveg')}>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        ry="2"
        stroke="red"
        strokeWidth="2"
      />
      <polygon points="12,7 17,17 7,17" fill="red" />
    </svg>
  </button>

        </div>
        <div className="w-[45%] mx-auto mt-10">
          {
            restData.map((menuItems)=><MenuCard key={menuItems.card.card.title} menuItems={menuItems.card.card} foodselected={selected}></MenuCard>)
          }
        </div>
        </div>
        </div>
      )
}