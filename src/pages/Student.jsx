import React from 'react'

function Student({ name, fname, setData }) {
  return (
    <>
      <h1 className='text-4xl text-center'>
        Hello {name} {fname}
      </h1>

      <button 
        className="bg-blue-500 text-white text-center px-4 py-2 mt-4"
        onClick={() => setData("jain")}
      >
        Update
      </button>
    </>
  )
}

export default Student