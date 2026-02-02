import Header from "./Header";
import FoodOption from "./FoodOption";
import GroceryOption from "./GroceryOptions";
import ReastaurantOption from "./DineOption";
import SwiggyApp from "./SwiggyApp";
import CitiesCard from "./CitiesCard";
import Footer from "./Footer";
 
 export default function Home(){
    return(
        <>
        <Header/>
        <FoodOption/>
        <GroceryOption/>
        <ReastaurantOption/>
        <SwiggyApp/>
        <CitiesCard/>
        <Footer/>
        </>
    )
 }