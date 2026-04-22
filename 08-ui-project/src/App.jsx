import React from 'react'
import Navbar from './components/hero-section/Navbar'
import Banner from './components/hero-section/Banner'


const App = () => {
  return (
    <div className="w-full h-screen bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580490390718-d5511109c7f4?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0')",
        }}>
      <Navbar />
      <Banner />
    
    </div>
    
  )
}

export default App