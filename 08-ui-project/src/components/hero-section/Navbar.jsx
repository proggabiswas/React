import React from 'react'
import Logo from './Logo'
import Tabs from './Tabs'


const Navbar = () => {
  return (
    <div className='w-full h-20 flex items-center justify-between'>
        <Logo />
        <Tabs />
        
    </div>
  )
}

export default Navbar