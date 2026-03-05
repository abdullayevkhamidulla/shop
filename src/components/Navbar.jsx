import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Navbar = () => {
    let wishlistLength = useSelector((state)=> state.shop.wishlist.length)

  return (
    <>
        <div className='Navbar'>
        <Link to={'/'}>
            <h1>Logo</h1>

        </Link>
            <div>
                <button>cart</button>
                <Link to={'/wishlist'}>
                <button>wishlist{wishlistLength}</button>
                </Link>
            </div>
        </div>
    </>
  )
}
export default Navbar
