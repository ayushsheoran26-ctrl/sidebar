import { useState,useCallback,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const[numberallowed,setnumber]=useState(false)
  const[character,setcharacter]=useState(false)
  const[password,generatpassword]=useState("")
  const passwordref=useRef(null)

  const passwordgenerator=useCallback(()=>{
     let pass="";
     let str="qwertyuio";
     if(numberallowed) str+= "1234567890";
     if(character) str+= "!"

     for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1);
      pass+=str.charAt(char);
     }
     generatpassword(pass)
  },[length,numberallowed,character,password])

  const copypasswordtoclickboard=useCallback(()=>{
    passwordref.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(()=>{passwordgenerator()},[length,numberallowed,character,generatpassword])

  return (
    <>
    
    <div className='text-center w-90 h-40 ml-150 mt-80   bg-gray-600 rounded-4xl  '>
      <h1 className="text-amber-50">password</h1>
      <div className="flex shadow-2xl rounded-lg overflow-hidden mb-4">
        <input type="text"
        value={password}
        className="outline-none mt-8 w-full py-1 px-5  shadow-2xl bg-amber-50"
        placeholder='password'
        readOnly
        ref={passwordref} />
        <button className=" outline-none mt-8  py-1 w-20  shadow-2xl text-2xl bg-amber-400 hover:bg-amber-700 active:scale-95"
        onClick={copypasswordtoclickboard}
         > copy</button>
      </div>
      <div className="flex text-sm gap-x-1 text-amber-50">
        <div className="flex items-center gap-x-1">
          <input type="range"
          min={8}
          max={100}
          value={length}
          className="cursor-pointer"
          onChange={(e)=>{setlength(e.target.value)}} />
          <label >length:{length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox"
          defaultChecked={numberallowed}
          id='numberinput'
          onChange={(e)=>{setnumber((prev)=>(!prev))}}
           />
           <label >number </label>
        </div>
         <div className="flex items-center gap-x-1">
          <input type="checkbox"
          defaultChecked={character}
          id='numberinput'
          onChange={(e)=>{setcharacter((prev)=>(!prev))}}
           />
           <label >character </label>
           </div>
      </div>
    </div>
   </>
  )
}

export default App
