import React, { useState } from 'react'

const App = () => {
  
  const [title, setTitle] = useState('')
  const [email, setEmail] = useState('') //two way binding

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Form submitted by: ", title)
    console.log("Email: ", email)
    setTitle('')
    setEmail('')
  }

  return (
    <div>
      <form action="" onSubmit={ (e)=> submitHandler(e)}  >
        <input type="text" 
        placeholder="Enter your name" 
        value={title}                 //two way binding
        onChange={(e)=>{
          setTitle(e.target.value)
        }}/>
        <input type="email" 
        placeholder="Enter your email"
        value={email}
        onChange={(e)=>{
          setEmail(e.target.value)
        }} />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App