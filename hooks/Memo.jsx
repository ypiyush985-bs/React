import React from "react";
import { useState, useMemo, useCallback } from "react";

const App = () => {

  const [count, setCount] = useState(0);
  let value = 0;

  function handleClick() {
  
    setCount(count + 1);
    console.log(value);
  }
  return (
    <div>
      <h1>value of count is :{count}</h1>
      <button onClick={handleClick}>increment</button>
    </div>
  );
};

export default App;
