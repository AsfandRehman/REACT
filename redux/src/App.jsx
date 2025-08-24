import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply } from "./components/counterSlice"


function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <>
    <Navbar />
      <div>
        currently count is 
        <button onClick={() => dispatch(decrement())}>-</button>
        {count}
        <button onClick={()=> dispatch(increment())}>+</button>
        <button onClick={()=> dispatch(multiply())}>*</button>
      </div>
      
    </>
  )
}

export default App
