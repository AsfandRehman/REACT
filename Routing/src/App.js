import React from 'react'
import Home from './comp/home'
import Contact from './comp/contact'
import Error from './comp/error'
import About from './comp/about'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'


function App() {
  return (
    <Router>
    <div>
      <h1>Hi Asfand</h1>
      <Link to={'/'}>Home</Link>
      <Link to={'/about'}>About</Link>
      <Link to={'/contact'}>Contact</Link>
      <Link to={'/error'}>Error</Link>
      <Routes>
         <Route path='/' element={<Home/>}></Route>
         <Route path='/about' element={<About/>}></Route>
         <Route path='/Contact' element={<Contact/>}></Route>
         <Route path='/Error' element={<Error/>}></Route>
      </Routes>

    </div>
    </Router>
  )
  
}

export default App