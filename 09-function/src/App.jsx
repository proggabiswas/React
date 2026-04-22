import React from 'react'

const App = () => {

  function handleClick(){
    return alert('Button clicked!')
  }

  return (
    <div>
      <h1>Functions</h1>
      <button onClick={handleClick}>Click me</button>
    </div>
  )
}

export default App