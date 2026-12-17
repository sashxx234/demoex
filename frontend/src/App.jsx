import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Reg from './components/Reg'
import Auth from './components/Auth'
import Profile from './components/Profile'
import Admin from './components/Admin'
import FormReq from './components/FormReq'
import { Navbar } from 'react-bootstrap'
import vk from '../src/assets/social/social.png'
import odn from '../src/assets/social/social.jpg'
import logo from '../src/assets/media/etazhi-logotip-vektor-48.jpg'
import Main from './components/Main'


 
function App() {


  return (
    <>
<Navbar style={{backgroundColor: '#6c757d'}}  expand="lg">
  <Navbar.Brand style={{color: '#0d47a1'}} href='/'>КонференцииРФ</Navbar.Brand>
  <img src={logo} style={{width:'40px'}} alt="" />
</Navbar>
<Routes>
   <Route element={<Main/>} path='/'/>
  <Route element={<Reg/>} path='/reg'/>
  <Route element={<Auth/>} path='/auth'/>
  <Route element={<Profile/>} path='/profile'/>
  <Route element={<Admin/>} path='/adm'/>
  <Route element={<FormReq/>} path='/form-req'/>
</Routes>
<Navbar  style={{backgroundColor: '#6c757d'}}  expand="lg">
  <img src={logo} style={{width:'40px'}} alt="" />
  <img src={vk} style={{width:'40px'}} alt="" />
  <img src={odn} style={{width:'40px'}} alt="" />
</Navbar>

    </>
  )
}

export default App
