import React, { useState } from 'react'

const App = () => {

  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    setCount(count - 1)
  }

  return (
    <div className='p-4 h-screen w-screen flex justify-center items-center bg-gradient-to-r from-purple-400 to-pink-400 '>
      <div className='flex flex-col items-center justify-center gap-4 h-150 w-150 bg-gray-200 rounded-2xl shadow-lg ' >  
        <h3 className='text-2xl font-bold'>Counter App</h3>
        <h2 className='text-6xl'>{count}</h2>
        <div className='flex gap-4'>
          <button className='border-purple-400 bg-purple-400 w-42 h-12 text-2xl rounded-lg bg-gradient-to-r from-purple-400 to-pink-400' onClick={increment}>Increment</button>
          <button className='border-red-400 bg-red-400 w-42 h-12 text-2xl rounded-lg bg-gradient-to-r from-red-400 to-orange-400' onClick={decrement}>Decrement</button>
        </div>
        <button className='border-blue-400 bg-blue-400  w-88 h-12 text-2xl rounded-lg bg-gradient-to-r from-blue-400 to-cyan-400' onClick={() => setCount(0)}>Reset</button>
        <button className='border-green-400 bg-green-400  w-88 h-12 text-2xl rounded-lg bg-gradient-to-r from-green-400 to-emerald-400' onClick={() => setCount(Math.floor(Math.random() * 100))}>Generate Random</button>
      </div>
    </div>
  )
}

export default App