import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'
import Profile from './Component/Profile'
import Login from './Component/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
   <h1  >context api</h1>
   <Profile/>
   <Login/>
   </UserContextProvider>
  )

}

export default App
