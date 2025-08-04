import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdminUpdateUserMutation, useGetUserDetailsQuery } from "../../Api/userApi";
import AdminLayout from "./AdminLayout";
import toast from "react-hot-toast";

function UpdateUserAdmin() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();
  const params = useParams();

  const { data } = useGetUserDetailsQuery(params?.id);
  const [updateUser, { error, isSuccess }] = useAdminUpdateUserMutation();

  useEffect(() => {
    if (data?.users) {
      setName(data.users.name);
      setEmail(data.users.email);
      setRole(data.users.role);
    }

    if (error) {
      toast.error(error?.data?.message || "Failed to update user");
    }

    if (isSuccess) {
      toast.success("User updated successfully");
      navigate("/admin/user");
    }
  }, [data, error, isSuccess, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    const userData = { email, name, role };
    updateUser({ id: params.id, body: userData });
  };

  return (
    <AdminLayout>
      <div className="row wrapper">
        <div className="col-10 col-lg-8">
          <form className="shadow-lg" onSubmit={submitHandler}>
            <h2 className="mb-4">Update User</h2>

            <div className="mb-3">
              <label htmlFor="name_field" className="form-label">Name</label>
              <input
                type="text"
                id="name_field"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email_field" className="form-label">Email</label>
              <input
                type="email"
                id="email_field"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="role_field" className="form-label">Role</label>
              <select
                id="role_field"
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="btn update-btn w-100 py-2">
              Update
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}

export default UpdateUserAdmin;
