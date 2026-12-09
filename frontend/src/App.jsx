import './App.css'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'
import Landing from './pages/landing'

import Admin from './pages/Admin/adminlayout'
import AdminDashboard from './pages/Admin/dashboard'
import AdminSettings from './pages/Admin/settings'
import AdminUserDetails from './pages/Admin/userdetails'


function App() {
  
  return (
      <BrowserRouter>
         <Routes>
           <Route path="/login" element={<Login/>}/>
           <Route path="/register" element={<Register/>}/>
           <Route path="/" element={<Landing/>}/>
            
          <Route path="/admin" element={<Admin/>}>
              <Route path="dashboard" element={<AdminDashboard/>}/>
              <Route path="settings" element={<AdminSettings/>}/>
              <Route path="userdetails" element={<AdminUserDetails/>}/>
          </Route>
          
         </Routes>
      </BrowserRouter>
  )
}
export default App