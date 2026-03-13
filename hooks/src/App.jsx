import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This code runs AFTER the component has re-rendered with the new count
    console.log("Count is now: ", count); 
  }, [count]); // Add count as a dependency

  const handleClick = () => {
    setCount(count + 1);
    // console.log("Still the old count: ", count); // This logs the old value
  };

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={handleClick}>
        Click me
      </button>
    </div>
  );
}
