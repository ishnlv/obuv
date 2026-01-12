import React from 'react'
import { Route , Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Categories from './Pages/Categories'
import Card from './Pages/Card'




const App = () => {
  return (
    <div>
       <Navbar />
         <Routes>
                      
                      <Route path='/' element={<Home/>}></Route>
                      <Route path='/categories' element={<Categories/>}></Route>
                   <Route path='/card' element={<Card/>}></Route>
                </Routes>
             
    </div>
  )
}

export default App