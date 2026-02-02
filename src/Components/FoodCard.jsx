export default function FoodCard({foodData}){
    return(
        
        <>
        <a href={foodData.action.link}>
        <img className="w-52 h-60" src={`https://media-assets.swiggy.com/swiggy/image/upload/${foodData.imageId}`}></img>
        </a>
        </>
    )
}