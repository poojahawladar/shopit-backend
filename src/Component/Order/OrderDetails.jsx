import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useOrderDetailsQuery } from "../../Api/OrderApi";
import Loder from "../Loder";
import toast from "react-hot-toast";

function OrderDetails() {
  const params = useParams();
  const { data, isLoading, error } = useOrderDetailsQuery(params.id);

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Failed to fetch order");
    }
  }, [error]);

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
  const isPaid = paymentInfo?.status === "paid" ? true : false;

  return (
    <div className="row d-flex justify-content-center">
      <div className="col-12 col-lg-9 mt-5 order-details">
        <div className="d-flex justify-content-between align-items-center">
          <h3 className="mt-5 mb-4">Your Order Details</h3>
          <a className="btn btn-success" href={`/invoice/order/${_id}`}>
            <i className="fa fa-print"></i> Invoice
          </a>
        </div>

        {/* Order Summary */}
        <table className="table table-striped table-bordered">
          <tbody>
            <tr>
              <th scope="row">Order ID</th>
              <td>{_id}</td>
            </tr>
            <tr>
              <th scope="row">Status</th>
              <td className={orderStatus === "Delivered" ? "greenColor" : "redColor"}>
                <b>{orderStatus}</b>
              </td>
            </tr>
            <tr>
              <th scope="row">Date</th>
              <td>{new Date(createdAt).toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

        {/* Shipping Info */}
        <h3 className="mt-5 mb-4">Shipping Info</h3>
        <table className="table table-striped table-bordered">
          <tbody>
            <tr>
              <th scope="row">Name</th>
              <td>{user?.name}</td>
            </tr>
            <tr>
              <th scope="row">Phone No</th>
              <td>{shippingInfo?.phone}</td>
            </tr>
            <tr>
              <th scope="row">Address</th>
              <td>
                {shippingInfo?.address}, {shippingInfo?.city}, {shippingInfo?.zipCode},{" "}
                {shippingInfo?.country}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Payment Info */}
        <h3 className="mt-5 mb-4">Payment Info</h3>
        <table className="table table-striped table-bordered">
          <tbody>
            <tr>
              <th scope="row">Status</th>
              <td className={isPaid ?"greenColor":"redColor"}>
                <b>{paymentInfo?.status || "Not Paid"}</b>
              </td>
            </tr>
            <tr>
              <th scope="row">Method</th>
              <td>{paymentMethod || "N/A"}</td>
            </tr>
            <tr>
              <th scope="row">Amount Paid</th>
              <td>${totalAmount?.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        {/* Order Items */}
        <h3 className="mt-5 my-4">Order Items:</h3>
        <hr />
        {orderItems.length > 0 ? (
          orderItems.map((item) => (
            <div className="cart-item my-1" key={item._id}>
              <div className="row my-5">
                <div className="col-4 col-lg-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    height="45"
                    width="65"
                  />
                </div>
                <div className="col-5 col-lg-5">
                  <a href={`/products/${item.product}`}>{item.name}</a>
                </div>
                <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                  <p>${item.price}</p>
                </div>
                <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                  <p>{item.quantity} Piece(s)</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No items in this order.</p>
        )}
        <hr />
      </div>
    </div>
  );
}

export default OrderDetails;
