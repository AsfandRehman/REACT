
import './App.css';
import Navbar from './components/navbar.js';



function App() {
  let a = "amaan"
  return (
    // <> used to write something outside default app </>
   
  <div>
    <h1>{a}</h1>
    <Navbar name="asfand" age={20}/>
    <Navbar name="nouman" age={24}/>
    <Navbar name="haras" age={26}/>
  </div>  
  
    
  );
}

export default App;
