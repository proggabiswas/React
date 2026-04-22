import React from 'react'
import { Bookmark } from 'lucide-react'

const Leftbanner = () => {
  return (
    <div className=' h-3/4 w-1/3 '>
        <p className='text-xl text-white mt-20'>Lorem ipsum dolor sit.</p>
        <h1 className='text-7xl font-bold text-white mt-1 leading-20'>Discover <br /><span className='text-'>Your</span> Dream</h1>
        <p className='text-lg text-white mt-5 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur distinctio cumque numquam! Sunt facere consectetur obcaecati asperiores dolore dignissimos, esse dolores sapiente rerum, tenetur explicabo. </p>
        <div className='flex'>
            <button className='bg-white text-yellow-500 font-bold py-2 px-4 rounded-full mt-10 mr-5 '><Bookmark size={18} strokeWidth={2.25} /></button>
            <button className='bg-transparent border border-white text-white font-bold py-2 px-4 rounded-full mt-10 mr-5'>Get Started</button>
        </div>

    </div>
  )
}

export default Leftbanner