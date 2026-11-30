import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Registration from './pages/registration'
import Landing from './pages/landing'
import User from './pages/user/userlayout'
import UserDashboard from './pages/user/dashboard'
import UserSettings from './pages/user/settings'
import UserMessage from './pages/user/message'
import UserDeliveryStatus from './pages/user/deliverystatus'
import Deliverymandashboard from './pages/deliveryman/dashboard'
import Deliverymansettings from './pages/deliveryman/settings'
import Delivery from './pages/deliveryman/deliverylayout'
import Deliverymanmessage from './pages/deliveryman/message'
import DMDeliveryStatus from './pages/deliveryman/deliverystatus'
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
           <Route path="/user" element={<User/>}>
              <Route path="dashboard" element={<UserDashboard/>}/>
              <Route path="settings" element={<UserSettings/>}/>
              <Route path="message" element={<UserMessage/>}/>
              <Route path="deliverydetails" element={<UserDeliveryStatus/>}/>
          </Route>
          
          <Route path="/delivery" element={<Delivery/>}>
              <Route path="dashboard" element={<Deliverymandashboard/>}/>
              <Route path="settings" element={<Deliverymansettings/>}/>
              <Route path="message" element={<Deliverymanmessage/>}/>
              <Route path="deliverydetails" element={<DMDeliveryStatus/>}/>
          </Route>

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