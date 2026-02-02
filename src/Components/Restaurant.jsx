import { useEffect, useState } from "react";
import ShimmerCard from "./ShimmerCard";
import RestCard from "./RestCard";

export default function Reastaurant() {
  const [restData, setRestData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const proxyServer = "https://cors-anywhere.herokuapp.com/";
      const swiggyApi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.717&lng=75.8337&is-seo-homepage-enabled=true";

      const response = await fetch(proxyServer + swiggyApi);
      const data = await response.json();

      setRestData(
        data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
      );
    }
    fetchData();
    
  }, []);

  if (restData.length === 0) {
    return (
      <div className="flex flex-wrap w-[80%] mx-auto gap-6 mt-10">
        {Array(10)
          .fill("")
          .map((_, index) => (
            <div key={index} className="w-[280px]">
              <ShimmerCard />
            </div>
          ))}
      </div>
    );
  }

  return (
    
    <div className="max-w-[1500px] mx-auto mt-12">
      <h2 className="text-3xl font-bold">
            Restaurants with online food delivery in Indore
      </h2>

      <div className="grid grid-cols-4 gap-x-8 gap-y-12 mt-6">
        {restData.map((restInfo) => (
          <RestCard key={restInfo.info.id} restInfo={restInfo} />
        ))}
      </div>
    </div>
  );
}

