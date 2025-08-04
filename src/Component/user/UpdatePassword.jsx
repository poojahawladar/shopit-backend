import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useUpdate_passwordMutation } from '../../Api/userApi';
import UserLayOut from '../auth/userLayout';

function UpdatePassword() {
    const [oldpassword,setOldPassword]=useState("");
    const [password,setNewPassword]=useState("");
    const [update_password,{isLoading,error,isSuccess}]=useUpdate_passwordMutation();
    const Navigate=useNavigate();
    useEffect(() => {
       
        if (error) {
          toast.error(error?.data?.message);
        }
        if (isSuccess) {
          toast.success("Password updated");
          Navigate("/me/profile");
        }
      }, [ error, isSuccess]);
      
const submitHandler = (e) => {
    e.preventDefault();
    const userData = { oldpassword, password };
    update_password(userData);
    console.log(userData)
  };
  return (
      <UserLayOut>
       <div className="row wrapper">
    <div className="col-10 col-lg-8">
      <form className="shadow rounded bg-body"  method="post" onSubmit={submitHandler}>
        <h2 className="mb-4">Update Password</h2>
        <div className="mb-3">
        <label htmlFor="old_password_field" className="form-label">

            Old Password
          </label>
          <input
            type="password"
            id="old_password_field"
            className="form-control"
            value={oldpassword}
            onChange={(e)=>{setOldPassword(e.target.value)}}
          />
        </div>

        <div className="mb-3">
          <label for="new_password_field" className="form-label">
            New Password
          </label>
          <input
            type="password"
            id="new_password_field"
            className="form-control"
            value={password}
            onChange={(e)=>{setNewPassword(e.target.value)}}
          />
        </div>

        <button type="submit" className="btn update-btn w-100" disabled={isLoading}>
            {isLoading ? "Updating":"Update Password"}
     
        </button>
      </form>
    </div>
  </div></UserLayOut>
  )
}

export default UpdatePassword