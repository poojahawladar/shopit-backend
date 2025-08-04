import React, { useEffect, useState } from 'react';

import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import toast from 'react-hot-toast';
import { useResetPasswordMutation } from '../../Api/userApi';

function ResetPassword() {
  const [confirmPassword, setConfirmPassword] = useState("");
  const [password, setPassword] = useState("");
  const [resetPassword, { isLoading, error, isSuccess }] = useResetPasswordMutation();
  const navigate = useNavigate();
  const params = useParams();
  const { isAuthicated } = useSelector((state) => state.auth);
  console.log("Reset Token:", params?.resetPasswordToken);
  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) 
    {
      return toast.error("Passwords do not match, try again!");
    }
    const data = { password, confirmPassword };
    resetPassword({ token: params?.resetPasswordToken, body: data });
  };

  useEffect(() => {
    if (isAuthicated) {
      navigate("/");
    }
    if (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }
    if (isSuccess) {
      toast.success("Password updated successfully");
      navigate("/login");
    }
  }, [error, isAuthicated, isSuccess]);

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
          <h2 className="mb-4">New Password</h2>

          <div className="mb-3">
            <label htmlFor="password_field" className="form-label">Password</label>
            <input
              type="password"
              id="password_field"
              className="form-control"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirm_password_field" className="form-label">Confirm Password</label>
            <input
              type="password"
              id="confirm_password_field"
              className="form-control"
              name="confirm_password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            id="new_password_button"
            type="submit"
            className="btn w-100 py-2"
            disabled={isLoading}
          >
            {isLoading ? "Setting..." : "Set Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
