import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showbtn, setshowbtn] = useState(false)
  const [todos, setTodos] = useState([
    {
      title: "Hey",
      desc: "I am a good todo"
    },
    {
      title: "Hey Another todo",
      desc: "I am a good todo too"
    },
    {
      title: "Hey I am grocery todo",
      desc: "I am a good todo but I am grocery todo"
    },

  ])

  // const Todo = ({todo}) => {
  //   return (<>
  //   <div className="m-4 border border-1 border-purple-400">

  //     <div className="todo">{todo.title}</div>
  //     <div className="todo">{todo.desc}</div>
  //   </div>
  //     </>)
  // }

  return (
    <>
      <h1>Vite + React</h1>
      {/* conditional rendering  */}
      {/* line 40 used when we used if else */}
      {showbtn ? <button>showbtn is true</button> : <button>showbtn is false</button>}

      {/* line 43 used when we used only if */}
      {showbtn && <button>showbtn is true</button>}


      {/* list rendering */}
      {/* two methods to render a list with help of map. we should give a unique key to each element in the list. */}
      {todos.map(todo => {
        // method 1
        return <Todo key={todo.title} todo={todo}/>
        
        // method 2
        return <div key={todo.title} className="m-4 border border-1 border-purple-400">

          <div className="todo">{todo.title}</div>
          <div className="todo">{todo.desc}</div>
        </div>
      })}
      <div className="card">
        <button onClick={() => setshowbtn(!showbtn)}>
          Toggle showbtn
        </button>
      </div>
      
    </>
  )
}

export default App