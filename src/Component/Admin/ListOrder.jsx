import React, { useEffect, useMemo } from "react";
import { useDeleteOrderMutation, useGetAdminOrderDetailsQuery } from "../../Api/OrderApi";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Loder from "../Loder";
import AdminLayout from "./AdminLayout";
import { useTable, useSortBy } from "react-table";
import "./table.css"; // Optional: For custom styles

function ListOrder() {
  const { data, isLoading, error } = useGetAdminOrderDetailsQuery();
  const [deleteOrder, { error: deleteError, isLoading: isDeleteLoading, isSuccess }] = useDeleteOrderMutation();

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Failed to fetch orders");
    }
    if (deleteError) {
      toast.error(deleteError?.data?.message || "Failed to delete order");
    }
    if (isSuccess) {
      toast.success("Order deleted successfully");
    }
  }, [error, deleteError, isSuccess]);

  const deleteOrderHandler = async (id) => {
    try {
      await deleteOrder(id).unwrap();
      // toast is handled in useEffect
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete order");
    }
  };

  const columns = useMemo(() => [
    {
      Header: "ID",
      accessor: "id",
    },
    {
      Header: "Payment Status",
      accessor: "PaymentStatus",
    },
    {
      Header: "Order Status",
      accessor: "OrderStatus",
    },
    {
      Header: "Actions",
      accessor: "actions",
      disableSortBy: true,
    },
  ], []);

  const rows = useMemo(() => {
    return data?.orders?.map(order => ({
      id: order._id,
      PaymentStatus: order?.paymentInfo?.status?.toUpperCase(),
      OrderStatus: order?.orderStatus,
      actions: (
        <div className="d-flex gap-1" style={{ marginBottom: 0 }}>
          <Link to={`/admin/orders/${order._id}`} className="btn btn-outline-primary btn-sm">
            <i className="fa fa-pencil"></i>
          </Link>
        
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => deleteOrderHandler(order?._id)}
            disabled={isDeleteLoading}
            style={{ marginBottom: 0 }}
          >
            <i className="fa fa-trash"></i>
          </button>
        </div>
      ),
    })) || [];
  }, [data, isDeleteLoading]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows: tableRows,
    prepareRow,
  } = useTable({ columns, data: rows }, useSortBy);

  if (isLoading) return <Loder />;

  return (
    <AdminLayout>
      <div className="container mt-4">
        <h2>Total Orders: {data?.orders?.length || 0}</h2>
        <table className="table table-bordered" {...getTableProps()}>
          <thead className="thead-light">
            {headerGroups.map(headerGroup => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column => (
                  <th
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
                <tr {...row.getRowProps()}>
                  {row.cells.map(cell => (
                    <td className="text-center" {...cell.getCellProps()}>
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

export default ListOrder;
