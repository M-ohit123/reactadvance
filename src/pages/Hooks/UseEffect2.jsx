import React, { useEffect, useState } from "react";

function UseEffect2() {
  const [data, setData] = useState(100);
  const [count, setCount] = useState(1);

  useEffect(() => {
    console.log("Hello Data");
  }, [data]);

  useEffect(() => {
    console.log("Hello Count");
  }, [count]);

  return (
    <>
      <h1>Use Effect : {data} </h1>
      <button
        className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
        onClick={() => setData(data + 1)}
      >
        Click
      </button>

      <br /><br />

      <h1>count: {count}</h1>
      <button
        className="bg-yellow-500 text-white px-4 py-2 mt-4 rounded"
        onClick={() => setCount(count + 2)}
      >
        Click count
      </button>
    </>
  );
}

export default UseEffect2;