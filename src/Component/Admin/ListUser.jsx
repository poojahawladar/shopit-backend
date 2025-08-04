import React, { useEffect, useMemo } from "react";
import { useDeleteUserMutation, useGetAdminUserQuery } from "../../Api/userApi";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Loder from "../Loder";
import AdminLayout from "./AdminLayout";
import { useTable, useSortBy } from "react-table";
import "./table.css"; // Optional: For custom styles

function ListUser() {
  // ✅ Correct query hook usage
  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useGetAdminUserQuery();
const [deleteUser,{isLoading:isDeleteLoading,error:deleteError,isSuccess}]=useDeleteUserMutation();
  // ✅ Show error toast on failure
  useEffect(() => {
    if (userError) {
      toast.error(userError?.data?.message || "Failed to fetch users");
    }
    if(deleteError)
    {
        toast.error(deleteError?.data?.message || "Failed to fetch users");
    }
    if(isSuccess)
    {
        toast.success("user Deleted")
    }
  }, [userError,isSuccess]);
  const deleteUserHandler = async (id) => {
    try {
      await deleteUser(id).unwrap();
      // toast is handled in useEffect
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete user");
    }
  };

  // ✅ Define table columns
  const columns = useMemo(() => [
    {
      Header: "ID",
      accessor: "id",
    },
    {
      Header: "Name",
      accessor: "name",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Role",
      accessor: "role",
      disableSortBy: true,
    },
    {
      Header: "Actions",
      accessor: "actions",
      disableSortBy: true,
    },
  ], []);

  // ✅ Transform data for table rows
  const rows = useMemo(() => {
    return userData?.users?.map(user => ({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      actions: (
        <div className="d-flex gap-2 justify-content-center">
          <Link to={`/admin/users/${user._id}`} className="btn btn-outline-primary btn-sm">
            <i className="fa fa-pencil"></i>
          </Link>
          <button className="btn btn-outline-danger btn-sm" onClick={()=>deleteUserHandler(user._id)} disabled={isDeleteLoading}>
            <i className="fa fa-trash"></i>
          </button>
        </div>
      ),
    })) || [];
  }, [userData]);

  // ✅ React Table setup
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows: tableRows,
    prepareRow,
  } = useTable({ columns, data: rows }, useSortBy);

  // ✅ Show loader
  if (userLoading) return <Loder />;

  return (
    <AdminLayout>
      <div className="container mt-4">
        <h2>Total Users: {userData?.users?.length || 0}</h2>
        <table className="table table-bordered" {...getTableProps()}>
          <thead className="thead-light">
            {headerGroups.map(headerGroup => (
              <tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="text-center"
                  >
                    {column.render("Header")}
                    <span>
                      {column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {tableRows.map(row => {
              prepareRow(row);
              return (
                <tr key={row.id} {...row.getRowProps()}>
                  {row.cells.map(cell => (
                    <td key={cell.column.id} className="text-center" {...cell.getCellProps()}>
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default ListUser;
