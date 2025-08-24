import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const [adjective, setAdjective] = useState("good")

//   useCallback is used to memoize a function.
//   it only rerenders the component that is changed.  to optimize performance.
  const getAdjective = useCallback(() => {
    return "another" + count
  },[count] )
//   after applying this the value of adjective is not changed.

  return (
    <>
      <Navbar adjective={"good"} getAdjective={getAdjective} />
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App