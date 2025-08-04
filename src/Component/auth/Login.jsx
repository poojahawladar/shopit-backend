import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../Api/authApi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faLock } from '@fortawesome/free-solid-svg-icons';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const [showPassword, setShowPassword] = useState(false);

const togglePassword = () => setShowPassword(!showPassword);
  const [login, { isLoading, error, data }] = useLoginMutation();
   const {isAuthicated}=useSelector((state)=>state.auth);
   const Navigate=useNavigate();
  const submitHandler = (e) => {
    e.preventDefault();
    const loginData = { email, password };
    login(loginData);
  };

  useEffect(() => {

    if(isAuthicated)
    {
      Navigate("/");

    }
    if (error) {
      toast.error(error?.data?.message || "Login failed");
    }
  }, [error,isAuthicated]);

  useEffect(() => {
    if (data) {
      toast.success("Login successful!");
      // You can redirect the user here if needed
      // e.g., navigate("/dashboard");
    }
  }, [data]);

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
          <h2 className="mb-4">Login</h2>

          <div className="mb-3">
  <label htmlFor="email_field" className="form-label">Email</label>
  <div className="input-group">
    <input
      type="email"
      id="email_field"
      className="form-control"
      name="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter your Email"
    />
  </div>
</div>


          <div className="mb-3">
  <label htmlFor="password_field" className="form-label">Password</label>
  <div className="input-group">
    {/* Lock Icon on Left */}

    {/* Password Input */}
    <input
      type={showPassword ? "text" : "password"}
      id="password_field"
      className="form-control"
      name="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Enter your password"
    />

    {/* Eye Toggle Button on Right */}
    <button
      type="button"
      onClick={togglePassword}
      className="input-group-text bg-white border-start-0"
      style={{ cursor: "pointer" }}
      tabIndex={-1}
    >
      <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
    </button>
  </div>
</div>



          <a href="/password/forgot" className="float-end mb-4">Forgot Password?</a>

          <button
            id="login_button"
            type="submit"
            className="btn w-100 py-2"
            disabled={isLoading}
          >
            {isLoading ? "Authenticating..." : "LOGIN"}
          </button>

          <div className="my-3">
            <a href="/register" className="float-end">New User?</a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
