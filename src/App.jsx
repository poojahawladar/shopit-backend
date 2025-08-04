import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Footer from './Component/Footer'
import Header from './Component/Header'
import viteLogo from '/vite.svg'
import './App.css';
import Home from './Component/Home'
import {BrowserRouter as Router,Routes,Route, useRoutes} from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import ProductDetails from './Component/Product/ProductDetails'
import UseUserRoutes from './Component/Routes/UserRoutes'
import useAdminRoutes from './Component/Routes/AdminRoutes'

function App() {
  const [count, setCount] = useState(0)

  const userRoutes=UseUserRoutes();
  const adminRoutes=useAdminRoutes()
  return (
  <Router>
    <Toaster position='top-center'/>
 <Header/>
 <div className='container'>
 <Routes>
{userRoutes}
{adminRoutes}
 </Routes>
   
   
  
 </div>
 <Footer/>
 </Router>
  
  )
}

export default App
