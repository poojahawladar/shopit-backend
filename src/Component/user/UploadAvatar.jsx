import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useUpload_avatarMutation } from '../../Api/userApi';

import UserLayOut from '../auth/userLayout';

function UploadAvatar() {
    const {user}=useSelector((state=>state.auth));
    const [avatar,setavatar]=useState("");
    const[avatarpreview,setavatarpreview]=useState(user?.avatar ? user?.avatar?.url:"/images/default_avatar.jpg");
    const navigate=useNavigate();
    const [upload_avatar,{isLoading,error,isSuccess}]=useUpload_avatarMutation();
    useEffect(() => {
            if (error) {
          toast.error(error?.data?.message);
        }
        if (isSuccess) {
          toast.success("Avatar uploaded");
          navigate("/me/profile");
        }
      }, [ error, isSuccess]);
      
const submitHandler = (e) => {
  debugger;
    e.preventDefault();
    const userData = { avatar, };
  console.log(userData)
   
    upload_avatar(userData);
    
  };

  const onChange=(e)=>{
    debugger;
      const reader=new FileReader();
      reader.onload=()=>{

        if(reader.readyState === 2)
            {
                setavatarpreview(reader.result);
                setavatar(reader.result);
            }
      }
      reader.readAsDataURL(e.target.files[0]);

  }
  
    return (
      <UserLayOut>
    <div><div className="row wrapper">
    <div className="col-10 col-lg-8">
      <form
        className="shadow rounded bg-body"
        onSubmit={submitHandler}
      >
        <h2 className="mb-4">Upload Avatar</h2>

        <div className="mb-3">
          <div className="d-flex align-items-center">
            <div className="me-3">
              <figure className="avatar item-rtl">
                <img src={avatarpreview} className="rounded-circle" alt="image" />
              </figure>
            </div>
            <div className="input-foam">
              <label className="form-label" for="customFile">
                Choose Avatar
              </label>
              <input
                type="file"
                name="avatar"
                className="form-control"
                id="customFile"
                accept="images/*"
                onChange={onChange}
              />
            </div>
          </div>
        </div>

        <button
          id="register_button"
          type="submit"
          className="btn w-100 py-2"
          disabled={isLoading}
        >
            {isLoading ?"Uploading...":"Upload"}
        
        </button>
      </form>
    </div>
  </div></div>
  </UserLayOut>
  )
}

export default UploadAvatar;