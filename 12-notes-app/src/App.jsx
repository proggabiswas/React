import React from 'react'
import { useState } from 'react'

const App = () => {
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const newTask = [...task]
    newTask.push({title, content})
    setTask(newTask)
    
    setTitle('')
    setContent('')
  }

  const deleteHandler = (index) => {
    const newTask = [...task]
    newTask.splice(index, 1)
    setTask(newTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form action="" className='flex gap-4 lg:w-1/2 p-10 flex-col  ' onSubmit={(e) => submitHandler(e)}>
        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>
        <div className='h-full flex flex-col gap-5 p-5 bg-linear-to-r rounded-2xl ' >
         
         <input type="text" 
          placeholder='Title'
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          className='h-auto px-5 w-full font-medium py-2 border-2 outline-none rounded '/>
          
          
          <textarea 
          placeholder='Content' 
          value={content} 
          onChange={(e) => setContent(e.target.value)}
          className='h-full px-5 w-full font-medium py-2 flex items-start flex-row border-2 outline-none  rounded '
          ></textarea>
          
          <button
          className='bg-white active:scale-95 font-medium w-full outline-none  text-black px-5 py-2 rounded'>
          Add Note
        </button>
        </div>

      </form>

      <div  id='right1' className='lg:w-1/2 p-10 lg:border-l-2 ' >
        <h1 className='text-4xl mb-2 font-bold'>Recent Notes</h1>
        <div id='right' className='flex flex-wrap gap-5 mt-10 overflow-auto' >
          {task.map((item, index) => (
            <div key={index} className=' flex justify-start flex-col bg-linear-to-r rounded-2xl bg-amber-50 text-black  '>
              <div key={index} className='  w-50 h-55 p-5 break-words justify-start flex flex-col  '>
              <h1 className='text-xl font-bold mb-2 break-words'>{item.title}</h1>
              <p className='mt-2 leading-tight font-medium text-gray-500 break-words'>{item.content}</p>
            </div>
            <button onClick={() => deleteHandler(index)} className='bg-red-400 active:scale-95 font-medium w-auto outline-none  text-white  py-2.5 rounded-b-2xl '>
              Delete
            </button>
            </div>
            
          ))
          }
          
        </div>

      </div>
    </div>
  )
}

export default App