import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className=' text-white text-[12px] flex justify-center items-center  '>
        <nav className='flex justify-center gap-[800px] absolute top-15 '>
         <ul className='flex gap-4'>
        
          <li>
            <Link to="/categories" >Одежды</Link>
          </li>
          <li>
            <Link  to="/card" >Обувь </Link>
          </li>
          <li>
            <Link  to="/aksesuar" >Аксессуары </Link>
          </li>
          <li>
            <Link  to="/sumki" >Сумки </Link>
          </li>
          <li>
            <Link  to="/tovar" >Товары для спорта </Link>
          </li>
         </ul>
         <img className='absolute ' src="src/img/g8.png" alt="" />
         <div className='flex justify-between items-center gap-[100px]'>
         
         <img src="src/img/Frame 69.png" alt="" /></div>
</nav>
                
    </div>
  )
}

export default Navbar