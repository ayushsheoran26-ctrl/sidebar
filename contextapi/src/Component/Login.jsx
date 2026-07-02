import React,{useState,useContext, useEffect} from "react"
import UserContext from "../Context/Usercontext"

export default function Login(){
    const [username,setuserame]=useState('')
    const [password,setpassword]=useState('')
    const {setUser}=useContext(UserContext) 
    const handleSubmit=(e)=>{
        e.preventDefault()
        setUser({username,password})
    }

    return(
    <div>
        <h2>Login</h2>
        <input type="text"
        value={username}
        onChange={(e)=>setusername(e.target.value)}
        placeholder="username" />
        <input type="text"
        onChange={(e)=>setpassword(e.target.value)}
         placeholder="password" />
        <button onClick={handleSubmit}
        placeholder="Submit"></button>
    </div>
    )
}