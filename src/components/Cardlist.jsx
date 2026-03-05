import { useDispatch } from "react-redux"
import { Phones } from "../data/Phones"
import { addToWishlist } from "../redux/shopSlice"

function Cardlist(){
    const dispatch =useDispatch()
    return (
        <div className="Cardlist">
            {
                Phones.map((item)=> (
                    <div key={item.id} className="Card">
                        <h3>{item.brand}</h3>
                        <h3>{item.model}</h3>
                        <p>{item.price}</p>
                        <p>{item.description}</p>
                        <button onClick={()=> dispatch(addToWishlist(item))}>addToWishlist</button>
                    </div>
                ))
            }
        </div>
    )
}
export default Cardlist