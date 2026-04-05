import React, { useState } from 'react'

function UseState2() {
    const[count,SetCount ]=useState(0);
  return (
    <>
     <h1 className='text-center text-3xl'>{count}</h1> 
     <button onClick={()=>SetCount(count + 1)} className='bg-orange-400 rounded px-3 py-3 ml-3 mt-3 hover:bg-orange-400 shadow-lg transition text-white'>+</button>
     <button onClick={()=>SetCount(count - 1)} className='bg-orange-400 rounded px-3 py-3 ml-3 mt-3 hover:bg-orange-400 shadow-lg transition text-white'>-</button>
    </>
  )
}

export default UseState2
