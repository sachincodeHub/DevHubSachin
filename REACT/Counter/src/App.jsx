import React from 'react'
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0);
  function increase() {
   setCount(count+1)
   
    
  }
  function decrease() {
    if (count > 1) {
     setCount(count-1)
   }
    
  }
function Reset() {
  setCount(0);
}
  return (
    <>
      <div className='container'>
      <div className="display">
        <h1>increse:{count}</h1>
        <h1>decrease:{count}</h1>
        <h1>Reset:{count}</h1>
        
     </div>
        <button
          onClick={
            increase
        } className='btn'>incease +</button>
        
        <button
          onClick={
        decrease
        }
          className='btn'>decrease -</button>
        <button
     onClick={
            Reset
        }
          className='btn'>Reset</button>
    </div>
    </>
  )
}
