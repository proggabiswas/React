import React from 'react'
import Card from './Card'

const Rightbanner = () => {
  return (
    <div id='right' className='h-3/4 w-2/3 flex  p-5 rounded-lg overflow-x-auto shrink-0 flex-nowrap gap-10 '>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
    </div>
  )
}

export default Rightbanner