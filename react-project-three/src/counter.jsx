import react, { useState } from 'react'
import './counter.css'

const counter = () => {
    const [count, setCount] = useState(0);
  return (
    <div className='counter'>
        <p id="para"> you have clicked{count} times </p>
        <button id ="btn" on onClick={()=>{setCount(count+1)}}></button>
      
    </div>
  )
}

export default counter
