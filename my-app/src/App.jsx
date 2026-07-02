import { useState } from 'react'

function App() {
  const [color,change]=useState("olive")
  return (
    <div className="w-full h-screen duration-200"
      style={{backgroundColor:color}}>
      <h1>hiii</h1>

      <div className='fixed flex flex-wrap justify-center
      bottom-12 inset-x-0 px-2 '>
        <div className=" flex-wrap justify-center px-2 py-2  rounded-3xl ">
          <button onClick={()=> change("red")} className='outline-none px-7 py-4 rounded-full text-amber-50 shadow-lg' style={{backgroundColor:"red"}}></button>
           <button onClick={()=> change("blue")} className='outline-none px-7 py-4 rounded-full text-amber-50 shadow-lg' style={{backgroundColor:"blue"}}></button>
            <button onClick={()=> change("green")} className='outline-none px-7 py-4 rounded-full text-amber-50 shadow-lg' style={{backgroundColor:"green"}}></button>
             <button onClick={()=> change("purple")} className='outline-none px-7 py-4 rounded-full text-amber-50 shadow-lg' style={{backgroundColor:"purple"}}></button>

           </div>
      </div>
    </div>
      )
}




export default App
