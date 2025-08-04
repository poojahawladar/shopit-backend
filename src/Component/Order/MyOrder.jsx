import React, { useEffect, useMemo } from "react";
import { useMyOrdersQuery } from "../../Api/OrderApi";
import Loder from "../Loder";
import toast from "react-hot-toast";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../../../Redux/Features/cartSlice";
import { useTable, useSortBy } from "react-table";
import "./table2.css";

function MyOrder() {
  const { data, isLoading, error } = useMyOrdersQuery();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const orderSuccess = searchParams.get("order_success");

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Failed to fetch orders");
    }
    if (orderSuccess === "true") {
      dispatch(clearCart());
      navigate("/me/orders");
    }
  }, [error, orderSuccess, dispatch, navigate]);

  // ✅ Safe: Build data before rendering
  const ordersData = useMemo(() => {
    if (!data?.myorder) return [];
    return data.myorder.map((orderItem) => {
      const productNames = orderItem.orderItems
        .map((item) => `${item.name} (x${item.quantity})`)
        .join(", ");
      return {
        id: orderItem._id,
        products: productNames,
        amount: `₹${orderItem.totalAmount}`,
        orderStatus: orderItem.orderStatus,
        paymentStatus: orderItem?.paymentInfo?.status?.toUpperCase(),
        actions: orderItem._id,
      };
    });
  }, [data]);

  // ✅ Always define columns at the top level
  const columns = useMemo(() => [
    { Header: "Order ID", accessor: "id" },
    { Header: "Products", accessor: "products" },
    { Header: "Amount Paid", accessor: "amount" },
    { Header: "Order Status", accessor: "orderStatus" },
    { Header: "Payment Status", accessor: "paymentStatus" },
    {
      Header: "Actions",
      accessor: "actions",
      disableSortBy: true,
      Cell: ({ value }) => (
        <div className="d-flex gap-2 justify-content-center">
          <Link to={`/orderdetails/${value}`} className="btn btn-primary btn-sm">
            <i className="fa fa-eye"></i>
          </Link>
          <Link to={`/invoice/order/${value}`} className="btn btn-success btn-sm">
            <i className="fa fa-print"></i>
          </Link>
        </div>
      ),
    },
  ], []);

  // ✅ Always call useTable, even before loading
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable({ columns, data: ordersData }, useSortBy);

  // ✅ Return loader after all hooks
  if (isLoading) return <Loder />;

  return (
    <div className="container mt-4">
      <h2>{ordersData.length} Orders</h2>
      <table className="table table-bordered mt-3" {...getTableProps()}>
        <thead className="thead-light">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps(column.getSortByToggleProps())} className="text-center" key={column.id}>
                  {column.render("Header")}
                  <span>{column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""}</span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-3">No orders found</td>
            </tr>
          ) : (
            rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} key={row.original.id}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} className="text-center align-middle" key={cell.column.id}>
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyOrder;
