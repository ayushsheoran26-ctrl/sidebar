import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Themeprovider } from './Context/Theme'
import { Themecontext } from './Context/Theme'
import ThemeBtn from './component/Themebtn'
import Card from './component/Card'


function App() {
  const [thememode, settheme] = useState("light")
  const lightmode=()=>{  
    settheme("light")
  }
  const darkmode=()=>{
    settheme("dark")
  }
  useEffect(()=>{
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(thememode)
  },[thememode])

  return (
    <Themeprovider value={{thememode,lightmode,darkmode }} >
<div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn/>
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card/>
                    </div>
                </div>
            </div>
            </Themeprovider>

  )
}

export default App
