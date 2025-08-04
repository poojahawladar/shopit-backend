
import { useState } from 'react'


import Home from '../Home'
import {Route} from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import ProductDetails from '../Product/ProductDetails'
import Cart from "../cart/Cart.jsx"
import Login from '../auth/Login.jsx'
import Register from '../auth/Register'
import Profile from '../user/Profile'
import UpdateUser from '../user/UpdateUser'
import ProtectedRoute from '../auth/ProtectedRoute'
import UploadAvatar from '../user/uploadAvatar'
import UpdatePassword from '../user/UpdatePassword'
import ForgotPassword from '../auth/ForgotPassword'
import ResetPassword from '../auth/ResetPassword'
import Shipping from '../cart/Shipping'
import ConfirmOrder from '../cart/ConfirmOrder'
import Payment from '../cart/Payment'
import MyOrder from '../Order/MyOrder'
import OrderDetails from '../Order/OrderDetails'
import Invoice from '../Invoice/Invoice'
import NewReview from '../../../Reviews/NewReview';

function UserRoutes()
{
    return(
        <>
     
 <Route path='/' element={<Home/>}></Route>
 <Route path='/product/:id' element={<ProductDetails/>}></Route>
 <Route path='/login' element={<Login />} />
 <Route path='/register' element={<Register />} />
 <Route path='/me/profile' element={
 <ProtectedRoute>
 <Profile />
 </ProtectedRoute>} />
 <Route path='/me/update_profile' element={
 <ProtectedRoute><UpdateUser/></ProtectedRoute>
 } />
 <Route path='/me/upload_avatar' element={
 <ProtectedRoute><UploadAvatar/></ProtectedRoute>
 } />
 <Route path='/me/Update_Password' element={
 <ProtectedRoute><UpdatePassword/></ProtectedRoute>
 } />
 <Route path='/password/forgot' element={<ForgotPassword />} />
 <Route path='/password/reset/:token' element={<ResetPassword />} />
 <Route path='/cart' element={<Cart/>} />
 <Route path='/shipping' element={ <ProtectedRoute><Shipping/></ProtectedRoute>} />
 <Route path='/confirmorder' element={ <ProtectedRoute><ConfirmOrder/></ProtectedRoute>} />
 <Route path='/payment' element={ <ProtectedRoute><Payment/></ProtectedRoute>} />
 <Route path='/me/orders' element={ <ProtectedRoute><MyOrder/></ProtectedRoute>} />
 <Route path='/orderdetails/:id' element={ <ProtectedRoute><OrderDetails/></ProtectedRoute>} />
 <Route path='/invoice/order/:id' element={ <ProtectedRoute><Invoice/></ProtectedRoute>} />
 <Route path="/reviews" element={<ProtectedRoute><NewReview/></ProtectedRoute>}></Route>
  
        </>
    )
}
export default UserRoutes;