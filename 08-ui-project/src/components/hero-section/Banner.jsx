import React from 'react'
import Leftbanner from './Leftbanner'
import Rightbanner from './Rightbanner'
const Banner = () => {
  return (
    <div className='w-full h-screen flex px-20 pt-30 '>
        <Leftbanner />
        <Rightbanner />
    </div>
  )
}

export default Banner