
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Wishlist from './components/Wish'
import Navbar from './components/Navbar'
import Cardlist from './components/Cardlist'


function App() {

  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Cardlist/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
      </Routes>
      
    </>
  )
}

export default App
