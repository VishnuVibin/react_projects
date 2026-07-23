import React from 'react'
import { useState } from 'react';
import './Counter.css'

const Counter = () => {
    const[count,setcount]=useState(0);
    const increment=()=>{
        setcount(count+1);
    }
    const decrement=()=>{
        setcount(count-1);
    }
    const reset=()=>{
        setcount(0);
    }

  return (
    <>
    <h1><center>COUNTER</center></h1>
    <div className="container">
        
    <h1>{count}</h1>

    <div className="button-row">
        <button className='decrement'onClick={decrement}>Decrement</button>
        <button className='increment'onClick={increment}>Increment</button>
    </div>

    <div className="reset-row">
        <button className='reset'onClick={reset}>Reset</button>
    </div>
</div></>
  )
}

export default Counter