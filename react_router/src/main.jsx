import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Routes } from 'react-router-dom'
import Home from './component/home/Home.jsx'
import Layout from './Layout.jsx'
import About from './component/About/About.jsx'
import Contact from './component/Contactus/Contact.jsx'
import User from './component/User/User.jsx'



const router=createBrowserRouter(
createRoutesFromElements(
  <Route path='/' element={<Layout/>} >
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/Contact' element={<Contact/>}/> 
    <Route path='/User/:userid' element={<User/>}/> 
  </Route>
)
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
 