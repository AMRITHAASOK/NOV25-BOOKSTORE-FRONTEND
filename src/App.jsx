
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import AllBooks from './users/pages/AllBooks'
import ViewBook from './users/pages/ViewBook'
import Contact from './users/pages/Contact'
import Careers from './users/pages/Careers'
import Profile from './users/pages/Profile'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import PaymentSuccess from './users/pages/PaymentSuccess'
import PaymentError from './users/pages/PaymentError'
import PageNotFound from './pages/PageNotFound'
import Preloader from './components/Preloader'
import { useEffect, useState } from 'react'

function App() {

  const [isLoading,setIsloading]=useState(false)

  useEffect(()=>{
    setTimeout(()=>{
        setIsloading(true)
      },5000)
  },[isLoading])

  return (
    <>

   <Routes>
    {/* user part */}
    <Route path='/' element={isLoading?<Home/>:<Preloader/>}/>
    <Route path='/register' element={<Auth register/>}/>
    <Route path='/login' element={<Auth/>}/>
    
  <Route path='/allbooks' element={<AllBooks/>}/>
    <Route path='/viewbook/:id' element={<ViewBook/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/careers' element={<Careers/>}/>
    <Route path='/profile' element={<Profile/>}/>
    {/* payment part */}
    <Route path='/paymet-success' element={<PaymentSuccess/>}/>
    <Route path='/paymet-error' element={<PaymentError/>}/>
    {/* admin part */}
    <Route path='/admin-home' element={<AdminHome/>}/>
    <Route path='/admin-books' element={<AdminBooks/>}/>
    <Route path='/admin-careers' element={<AdminCareers/>}/>
    <Route path='/admin-settings' element={<AdminSettings/>}/>
    
    <Route path='/payment-success' element={<PaymentSuccess/>}/>
    <Route path='/payment-error' element={<PaymentError/>}/>

    <Route path='*' element={<PageNotFound/>}/>
   
   </Routes>
  
  
    </>
  )
}

export default App
