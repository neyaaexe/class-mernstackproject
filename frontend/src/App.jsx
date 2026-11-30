import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Registration from './pages/registration'
import Landing from './pages/landing'

import Admin from './pages/admin/adminlayout'
import AdminDashboard from './pages/admin/dashboard'
import AdminSettings from './pages/admin/settings'
import AdminUserDetails from './pages/admin/userdetails'
import AdminDeliveryDetails from './pages/admin/deliverydetails'

function App() {
  
  return (
      <BrowserRouter>
         <Routes>
           <Route path="/login" element={<Login/>}/>
           <Route path="/registration" element={<Registration/>}/>
           <Route path="/" element={<Landing/>}/>

          <Route path="/admin" element={<Admin/>}>
              <Route path="dashboard" element={<AdminDashboard/>}/>
              <Route path="settings" element={<AdminSettings/>}/>
              <Route path="userdetails" element={<AdminUserDetails/>}/>
              <Route path="deliverydetails" element={<AdminDeliveryDetails/>}/>
          </Route>
          
         </Routes>
      </BrowserRouter>
  )
}
export default App