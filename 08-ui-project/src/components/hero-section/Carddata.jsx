import React from 'react'

const Carddata = (props) => {
  return (
    <div className=' w-full h-full bg-cover bg-center overflow-hidden absolute top-0 left-0'
         style={{backgroundImage: `url(${props.image})`}} >
        <div className='absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black to-transparent flex flex-col P-4'>
            <p className='text-sm text-white leading-relaxed px-4'>{props.upperText}</p>
            <h2 className='text-4xl font-bold text-white mb-10 px-4'>{props.lowerText}</h2>
        </div>
        
    </div>
  )
}

export default Carddata