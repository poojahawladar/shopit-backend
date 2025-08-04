import React from 'react';
import UserLayOut from '../auth/userLayout';
import { useSelector } from "react-redux";


function Profile() {
  const {user}=useSelector((state)=>state.auth)
  return (
    <UserLayOut>
       
     <div className="row justify-content-around  user-info">
   <div className="col-12 col-md-3">
     <figure className="avatar avatar-profile">
       <img
         className="rounded-circle img-fluid"
         src={user?.avatar ?user?.avatar?.url:"../images/default_avatar.jpg"}  
         alt={user?.name}
       />
     </figure>
   </div>

   <div className="col-12 col-md-5">
     <h4>Full Name</h4>
     <p>{user?.name}</p>

     <h4>Email Address</h4>
     <p>{user?.email}</p>

     <h4>Joined On</h4>
     <p>{user?.createdAt}</p>
   </div>
 </div>
    </UserLayOut>
  );
}

export default Profile;
