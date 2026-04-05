import React, { useState } from "react";

function UseState1() {
  const [data, Setdata] = useState("ram")

  const updateData = () => {
    Setdata("raj");
  };
  console.log("render")
  return (
    <>
      <h1 className="bg-yellow-300 text-center text-5xl">UseState {data}</h1>

      <button
        onClick={updateData}
        className="bg-orange-400 rounded px-3 py-3 ml-3 mt-3 hover:bg-orange-300 shadow-lg transition text-white"
      >
        update varibale
      </button>

       <button
        onClick={()=>Setdata("pninfossy")}
        className="bg-red-400 rounded px-3 py-3 ml-3 mt-3 hover:bg-orange-300 shadow-lg transition text-white"
      >
        update varibale
      </button>
    </>
  );
}

export default UseState1;