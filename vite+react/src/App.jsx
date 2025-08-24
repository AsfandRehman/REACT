import { useState } from 'react';
import React from 'react';

function App() {
  const [num,setNum] = useState(0);
  const [name,setName] = useState("ali")
  function changenum() {
    setNum(num+1)
  }
  function changename() {
    setName("asfand")
  }
  function dec() {
    setNum(num-1)
  }
  function reset() {
    setNum(num*0)
  }
  return (
    <div>App
      <h1>{num}</h1>
      <p>{name}</p>
      <button onClick={changenum} style={{backgroundColor:"red"}}>Change</button>
      <button onClick={changename}>name</button>
      <button onClick={dec}>dec</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}

export default App