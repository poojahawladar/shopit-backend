import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useUpdateUserMutation } from '../../Api/userApi';
import UserLayOut from '../auth/userLayout';

function UpdateUser() {
    const [email, setEmail] = useState('');
    const [name, setname] = useState('');
    const Navigate=useNavigate();
    const [UpdateUser,{isLoading,error,isSuccess}]=useUpdateUserMutation();
    const {user}=useSelector((state)=>state.auth);
    useEffect(() => {
        if (user) {
          setname(user.name);
          setEmail(user.email); 
        }
        if (error) {
          toast.error(error?.data?.message);
        }
        if (isSuccess) {
          toast.success("User updated");
          Navigate("/me/profile");
        }
      }, [user, error, isSuccess]);
      
const submitHandler = (e) => {
    e.preventDefault();
    const userData = { email, name };
  

    UpdateUser(userData);
  };
  return (
      <UserLayOut>
    <div className="row wrapper">
    <div className="col-10 col-lg-8">
      <form
        className="shadow rounded bg-body"
        onSubmit={submitHandler}
      >
        <h2 className="mb-4">Update Profile</h2>

        <div className="mb-3">
          <label htmlfor="name_field" className="form-label"> Name </label>
          <input
            type="text"
            id="name_field"
            className="form-control"
            name="name"
            value={name}
            onChange={(e)=>setname(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label for="email_field" className="form-label"> Email </label>
          <input
            type="email"
            id="email_field"
            className="form-control"
            name="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        <button type="submit" className="btn update-btn w-100" disabled={isLoading}>
            {isLoading?"Updating":"Update"}</button>
      </form>
    </div>
  </div>
  </UserLayOut>
  )
}

export default UpdateUser