import { useState, useContext } from 'react'
import UserContext from '../context/userContext'


function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault();
        setUser({username,password})
    }

  return (
    <div>f
        <h2>Login</h2>
        <input type="text" placeholder='user name' value={username} onChange={(e)=> setUsername(e.target.value)}/>
        {" "}
        <input type="password" placeholder='enter your pass' value={password} onChange={(e)=> setPassword(e.target.value)}/>
        <button onClick={handleSubmit}>Submit</button>
        </div>
 
  )
}

export default Login