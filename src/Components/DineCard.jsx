export default function RestaurantCard({ restaurantData }) {
  const info = restaurantData.info;

  return (
    <div className="w-[425px] bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer">
      {/* IMAGE */}
      <div className="relative">
        <a
          href={restaurantData?.cta?.link || "https://www.swiggy.com/dineout"}
          target="_blank"
        >
          <img
            src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.mediaFiles[0]?.url}`}
            alt={info.name}
            className="w-[425px] h-[250px] object-cover"
          />
        </a>

        {/* DARK GRADIENT */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none"></div>

        {/* NAME */}
        <h3 className="absolute bottom-3 left-3 text-white font-bold text-[23px] leading-tight truncate">
          {info.name}
        </h3>

        {/* RATING BADGE */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-green-700 text-white text-sm font-semibold px-2 py-[2px] rounded-md">
          ★ {info.rating.value}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-3 space-y-[6px]">
        {/* CUISINE + PRICE */}
        <div className="flex justify-between items-center text-[17px] text-gray-700">
          <span className="truncate max-w-[65%]">
            {info.cuisines.join(" · ")}
          </span>
          <span className="font-medium">{info.costForTwo}</span>
        </div>

        {/* ADDRESS + DISTANCE */}
        <div className="flex justify-between text-[16px] text-gray-500">
          <span className="truncate max-w-[65%]">
            {info.locationInfo.formattedAddress}
          </span>
          <span>{info.locationInfo.distanceString}</span>
        </div>

        {/* TABLE BOOKING */}
        <div className="inline-flex items-center gap-1 text-[16px] text-gray-700 mt-1">
          ✅ <span>Table booking</span>
        </div>

        {/* OFFER STRIP */}
        <div className="bg-green-100 text-green-900 text-sm px-3 py-2 rounded-lg mt-2 font-medium text-[16px]">
          {info.offerInfoV3?.paymentOffer?.title ||
            info.offerInfoV2?.customerOffer?.header ||
            "Special savings available"}
        </div>
      </div>
    </div>
  );
}
