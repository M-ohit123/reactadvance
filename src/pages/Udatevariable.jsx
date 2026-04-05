import React from 'react'

function Udatevariable() {
    let name ="ram";

    const updatedata =() => {
        name ="raj";
        alert(name);
    };
    console.log("render")
  return (
    <>
      <h1 className='text-2xl bg-yellow-500 text-center'>Updatevariable</h1>
        <h2 className='text-3xl '>{name}</h2>
        <button onClick={updatedata} className='bg-red-600 rounded '>update</button>
    </>
  )
}

export default Udatevariable
