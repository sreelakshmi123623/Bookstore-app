
import { Route} from 'react-router-dom'
import { Routes } from 'react-router-dom'
import './App.css'
import Home from './user/pages/Home'
import Allbook from './user/pages/Allbook'
import Contact from './user/pages/Contact'
import Authentication from './pages/Authentication'
import Profile from './user/pages/Profile'
import Viewbook from './user/pages/Viewbook'
import Adminhome from './Admin/pages/Adminhome'
import Admincollection from './Admin/pages/Admincollection'
import Adminprofile from './Admin/pages/Adminprofile'
import Preloader from './components/Preloader'
import { useContext, useState } from 'react'
import PaymentSuccess from './user/pages/PaymentSuccess'
import PaymentError from './user/pages/PaymentError'
import { routeGuardContext } from './ContexAPI/AuthContext'
import Pnf from './pages/Pnf'

function App() {

  const[loader,setLoader]=useState(true)
  const{role,authorized,setAuthorized}=useContext(routeGuardContext)

  setTimeout(()=>{
    setLoader(false)
  },8000)

  return (
    <>
    <Routes>
      {/* user without login */}
      <Route path='/' element={loader?<Preloader/>:<Home/>}/>
      <Route path='/all-book' element={<Allbook/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Authentication/>}/>
      <Route path='/register' element={<Authentication register/>}/>


      {/* user  who logined*/}
     { role=="user"&&
     <>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/view/:id' element={<Viewbook/>}/>
      <Route path='/payment-success' element={<PaymentSuccess/>}/>
      <Route path='/payment-failed' element={<PaymentError/>}/>
      </>}
      {/* admin */}
    {role=="admin"&&
    <>
    <Route path='/admin/home' element={<Adminhome/>}/>
      <Route path='/admin/collection' element={<Admincollection/>}/>
      <Route path='/admin/profile' element={<Adminprofile/>}/>
      </>}

      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    </>
  )
}

export default App
