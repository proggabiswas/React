import React from 'react'
import Carddata from './Carddata'

const Card = () => {

  const cardData = [
    {
      upperText: 'Lorem ipsum dolor sit amet consectetur',
      image: 'https://plus.unsplash.com/premium_photo-1673603988651-99f79e4ae7d3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      lowerText: 'Los Angeles, USA'
    },
    {
      upperText: 'Dolor sit amet consectetur adipisicing elit.',
      image: 'https://images.unsplash.com/photo-1527489377706-5bf97e608852?q=80&w=1559&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      lowerText: 'New York City, USA'
    },
    {
      upperText: 'Consectetur adipisicing ygyt qwhaj.',
      image: 'https://images.unsplash.com/photo-1528724872435-8ce3a8ccbd9a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      lowerText: 'Washington D.C., USA'
    },
    {
      upperText: 'Adipisicing elit hsuh wgshqui.',
      image: 'https://plus.unsplash.com/premium_photo-1671111266225-68b2ad19c292?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      lowerText: 'San Francisco, USA'
    },
    {
      upperText: 'Elit Lorem ipsum dolor sit amet ',
      image: 'https://images.unsplash.com/photo-1529025797902-c04dc9523016?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      lowerText: 'Kansas City, USA'
    }
  ];

  console.log(cardData)

  return (
    // <div  className='w-[300px] h-[400px] mt-20 bg-gray-500 shrink-0 overflow-hidden relative w-80 rounded-4xl'>
      
    //   {
    //     cardData.map(function(elem, idx){
    //       return (
    //       <div key={idx}>
    //         <Carddata  image={elem.image}/>
    //       </div>)
    //     })
    //   }
    // </div>
    <div className="flex gap-6">
  {cardData.map((elem, idx) => (
    <div key={idx} className="w-80 h-110 relative rounded-3xl overflow-hidden mt-25">
      <Carddata 
        upperText={elem.upperText}
        image={elem.image} 
        lowerText={elem.lowerText}
        />
    </div>
  ))}
</div>
    )
  }


export default Card