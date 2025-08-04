import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForgot_passwordMutation } from '../../Api/userApi';
function ForgotPassword() {
    const[email,setemail]=useState("");
    const [forgot_password,{isLoading,error,isSuccess}]=useForgot_passwordMutation();
    const {isAuthicated}=useSelector((state)=>state.auth);
    const Navigate=useNavigate();
    const submitHandler = (e) => {
        e.preventDefault();
        
        forgot_password({email});
      };
    
      useEffect(() => {
    
        if(isAuthicated)
        {
          Navigate("/");
    
        }
        if (error) {
          toast.error(error?.data?.message || "Login failed");
        }
        if(isSuccess)
        {
            toast.success("Email Sent .Please check your inbox");
        }
      }, [error,isAuthicated,isSuccess]);
    return (
    <div className="row wrapper">
    <div className="col-10 col-lg-5">
      <form
        className="shadow rounded bg-body"
        
        onSubmit={submitHandler}
      >
        <h2 className="mb-4">Forgot Password</h2>
        <div className="mt-3">
          <label for="email_field" className="form-label">Enter Email</label>
          <input
            type="email"
            id="email_field"
            className="form-control"
            name="email"
            value={email}
            onChange={(e)=>{setemail(e.target.value)}}

          />
        </div>

        <button
          id="forgot_password_button"
          type="submit"
          className="btn w-100 py-2"
          disabled={isLoading}
        >
         {isLoading ? "sending...":"Send Email"} 
        </button>
      </form>
    </div>
  </div>
  )
}

export default ForgotPassword