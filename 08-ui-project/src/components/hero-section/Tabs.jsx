import React from 'react'
import Searchlogo from './Searchlogo'
import Contactlogo from './Contactlogo'

const Tabs = () => {
  return (
    <div className='px-10 py-6 flex items-center  leading-loose lose'>
        <ul className='flex items-center gap-10 text-white text-sm tracking-wide cursor-pointer uppercase font-bold  '>
            <li className='border-b-2 border-transparent hover:border-white'>Home</li>
            <li className='border-b-2 border-transparent hover:border-white'>Holidays</li>
            <li className='border-b-2 border-transparent hover:border-white'>Destinations</li>
            <li className='border-b-2 border-transparent hover:border-white'>Deals</li>
            <li className='border-b-2 border-transparent hover:border-white'>Offers</li>
            <li className='border-b-2 border-transparent hover:border-white'>Contacts</li>
            <Searchlogo />
            <Contactlogo />

        </ul>
    </div>
  )
}

export default Tabs