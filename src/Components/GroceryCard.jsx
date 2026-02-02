export default function GroceryCard({groceryData}){
    return(
        
        <>
        
            <a href={groceryData.action.link} className="flex flex-col items-center ">
                <img className="w-50 h-60 " src={`https://media-assets.swiggy.com/swiggy/image/upload/${groceryData.imageId}`}></img>
                <h2 className="text-2xl font-semibold text-gray-700 text-center">{groceryData.action.text}</h2>
            </a>
        
        </>
    )
}