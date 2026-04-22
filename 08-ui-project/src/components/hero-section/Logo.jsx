import React from 'react'
import { Globe } from 'lucide-react'

const Logo = () => {
  return (
  <div className='px-10 py-6 flex items-center gap-3.5 leading-loose lose'>
    <Globe color="#ffffff" />
    <h3 className='uppercase font-bold text-white tracking-[0.3em]'>Globe Express</h3>
  </div>
    )
}

export default Logo