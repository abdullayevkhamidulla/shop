import { useDispatch, useSelector } from "react-redux"
import { removeFromWish } from "../redux/shopSlice"

function Wishlist(){
    
    const Wish = useSelector(state=> state.shop.wishlist);
    const dispatch = useDispatch()
    return (
        <div className="Wishlist">
            { 
                 Wish.length ===0 ? <p>No items in Wishlist</p>: Wish.map((item)=> (
                    <div key={item.id} className="Card">
                        <h3>{item.brand}</h3>
                        <h3>{item.model}</h3>
                        <p>{item.description}</p>
                        <button onClick={()=> dispatch(removeFromWish(item.id))}>delete</button>
                        
                    </div> 

                 ))  
            }
        </div>
    )
}
export default Wishlist