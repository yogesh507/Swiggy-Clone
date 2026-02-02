import { Link } from "react-router";

export default function Header(){
    return(
        <header className="bg-[#ff5200] font-sans">


            <div className="text-lg flex justify-between container mx-auto py-10 items-center">
                <img className="w-48 h-14" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
                <div className="text-white font-bold text-xl flex gap-10 items-center">
                    <a target="_blank" href="">Swiggy Corporate</a>
                    <a target="_blank" href="">Partner with us</a>
                    <button className=" w-50 h-16 flex gap-3 border border-white px-5 py-4 rounded-2xl items-center cursor-pointer">Get the App<svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-label="arrow-icon"><path d="M12.634 3.45a1 1 0 0 0-1.365 1.462l4.827 4.506c.238.221.44.41.614.577H2.996a1 1 0 0 0 0 2h13.777c-.186.18-.41.39-.677.64l-4.769 4.45a1 1 0 0 0 1.365 1.462l4.817-4.495c.546-.51 1.03-.96 1.367-1.376.365-.449.664-.979.664-1.65 0-.672-.299-1.201-.664-1.65-.338-.415-.821-.866-1.367-1.376z" fill="#FFFFFF" fillOpacity="0.92"/></svg></button>
                    <button className="w-40 h-16 flex  bg-black px-11 py-4 rounded-2xl cursor-pointer">Sign In</button>
                </div>
            </div>


            <div className="pt-18 pb-8 relative">

                <img className="w-80 h-150 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className="w-80 h-150 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>

                <div className="max-w-[70%] text-white font-bold container mx-auto text-center text-[57px] leading-tight">
                    Order food & groceries. Discover<br></br> best restaurants. Swiggy it!
                </div>

                <div className="max-w-[70%] container mx-auto flex gap-5 mt-6 justify-center ">


                    <div className="relative w-[27%]">

                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-8 h-8 text-[#ff5200] absolute left-5 top-1/2 -translate-y-1/2"
                        >
                        <path
                            fill="currentColor"
                            d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"
                        />
                        </svg>

                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="42"
                        height="42"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-800"
                        >
                        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" />
                        </svg>

                        <input
                        type="text"
                        placeholder="Enter your delivery location"
                        className="bg-white w-full h-[72px] pl-[55px] pr-12  text-lg rounded-2xl font-semibold outline-none "
                        />
                    </div>

                    <div className="relative w-[45%]">

                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6 absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                        </svg>

                        <input
                        type="text"
                        placeholder="Search for restaurant, item or more"
                        className="bg-white w-full h-18 pl-6 pr-12 text-xl rounded-2xl font-bold outline-none"
                        />
                    </div>


                </div>

            </div>



            <div className="max-w-[80%] container mx-auto flex cursor-pointer">
                <Link to="/restaurants">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                </Link>
                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
                </a>
                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
                </a>

            </div>
        </header>
    )
}