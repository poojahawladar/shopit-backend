import React, { useEffect } from "react";
import AdminLayout from "./AdminLayout";
import { Link, useParams } from "react-router-dom";
import { useOrderDetailsQuery, useUpdateOrderMutation } from "../../Api/OrderApi";
import toast from "react-hot-toast";
import Loder from "../Loder";
import "./table.css";
import { useState } from "react";

function ProcessOrder() {
  const params = useParams();
  const [status,setStatus]=useState();
  const { data, isLoading, error: fetchError } = useOrderDetailsQuery(params.id);
const [updateOrder, { error: updateError, isSuccess }] = useUpdateOrderMutation();
const getStatusClass = (status) => {
    switch (status) {
      case "Deliverd":
        return "text-success"; // green
      case "Shipped":
        return "text-primary"; // blue
      case "Processing":
      default:
        return "text-danger"; // red
    }
  };
  
  useEffect(() => {
     
    if (updateError) {
      toast.error(updateError?.data?.message || "order is delieverd");
    }
      if (isSuccess) {
        toast.success("Order updated successfully");
      }
  }, [updateError,isSuccess]);

  if (isLoading) return <Loder />;

  const order = data?.orderdetails;
  if (!order) return <p className="text-danger">Order not found.</p>;

  const {
    shippingInfo,
    orderItems = [],
    paymentInfo,
    paymentMethod,
    user,
    totalAmount,
    orderStatus,
    createdAt,
    _id,
  } = order;
  
  const isPaid = paymentInfo?.status === "paid";
const updateOrderHandler=(id)=>{
const data={status};
updateOrder({ id: order._id, body: { status } });
}
  return (
    <AdminLayout>
      <div className="row d-flex justify-content-around">
        <div className="col-12 col-lg-8 order-details">
          <h3 className="mt-5 mb-4">Order Details</h3>

          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th scope="row">Order ID</th>
                <td>{_id}</td>
              </tr>
              <tr>
                <th scope="row">Payment Status</th>
                <td className={isPaid ? "greenColor" : "redColor"}>
                  <b>{isPaid ? "Paid" : "Not Paid"}</b>
                </td>
              </tr>
              <tr>
                <th scope="row" >Order Status</th>
                <td className={getStatusClass(orderStatus)}>{orderStatus}</td>
              </tr>
              <tr>
                <th scope="row">Order Date</th>
                <td>{new Date(createdAt).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <h3 className="mt-5 mb-4">Shipping Info</h3>
          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th scope="row">Name</th>
                <td>{user?.name || "N/A"}</td> {/* From populated user */}
              </tr>
              <tr>
                <th scope="row">Phone No</th>
                <td>{shippingInfo?.phone || "N/A"}</td> {/* Corrected */}
              </tr>
              <tr>
                <th scope="row">Address</th>
                <td>
                  {shippingInfo?.address}, {shippingInfo?.city},{" "}
                  {shippingInfo?.zipCode}, {shippingInfo?.country}
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="mt-5 mb-4">Payment Info</h3>
          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th scope="row">Method</th>
                <td>{paymentMethod}</td>
              </tr>
              <tr>
                <th scope="row">Stripe ID</th>
                <td>{paymentInfo?.id || "N/A"}</td>
              </tr>
              <tr>
                <th scope="row">Total Amount</th>
                <td>${totalAmount}</td>
              </tr>
            </tbody>
          </table>

          <h3 className="mt-5 my-4">Order Items:</h3>
          <hr />
          {orderItems.map((item, index) => (
            <div className="cart-item my-1" key={index}>
              <div className="row my-5">
                <div className="col-4 col-lg-2">
                  <img
                    src={item.image || "/images/default_product.png"}
                    alt={item.name}
                    height="45"
                    width="65"
                  />
                </div>
                <div className="col-5 col-lg-5">
                  <a href={`/product/${item.product}`}>{item.name}</a>
                </div>
                <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                  <p>${item.price}</p>
                </div>
                <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                  <p>{item.quantity} Piece(s)</p>
                </div>
              </div>
            </div>
          ))}
          <hr />
        </div>

        <div className="col-12 col-lg-3 mt-5">
          <h4 className="my-4">Update Status</h4>
          <div className="mb-3">
            <select className="form-select" name="status" value={status} onChange={(e)=>setStatus(e.target.value)}>
              <option value="Proccesing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Deliverd">Delivered</option>
            </select>
          </div>
          <button className="btn btn-primary w-100" onClick={()=>updateOrderHandler(order._id)}>Update Status</button>

          <h4 className="mt-5 mb-3">Order Invoice</h4>
          <Link to={`/invoice/order/${order._id}`} className="btn btn-success w-100">
            <i className="fa fa-print"></i> Generate Invoice
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}


export default ProcessOrder;
