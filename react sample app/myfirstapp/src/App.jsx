import { useState } from 'react'
import './App.css'

function App() {
  const [num, setNum] = useState(0)
  const [name, setName] = useState("asfand")
  function changenum() {
    setNum(num+1)
  }
  function changename() {
    setName("ali")
  }
  return (
    <div>
      <h1>{num}</h1>
      <h1>{name}</h1>
      <button onClick={changenum}>Change</button>
      <button onClick={changename}>name</button>
    </div>
  )
}
export default App
