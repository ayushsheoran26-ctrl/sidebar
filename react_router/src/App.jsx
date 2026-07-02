import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Home from './component/home/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <footer/>
     <Home/>
    </>
  )
}

export default App
