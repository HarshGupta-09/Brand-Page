import React from 'react'

const Nav = () => {
  return (
    
         <nav className='flex justify-between bg-[#FFFFFF] max-w-[1280px] m-auto h-[72px] items-center'>
      <div className='logo'>
        <img src="./public/brand_logo.png" alt="logo" />

      </div>
      <ul className='flex gap-[24px] cursor-pointer'>
        <li>Menu</li>
        <li>Location</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

       <button className='bg-[#D01C28] h-[32px] text-white font-[500]  px-[1rem] '>Login</button>
    </nav>
  
  )
}

export default Nav
