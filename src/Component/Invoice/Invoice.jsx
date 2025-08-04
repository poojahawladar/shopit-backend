import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { useOrderDetailsQuery } from "../../Api/OrderApi";
import Loder from "../Loder";
import "./Invoice/invoice.css";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Invoice() {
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
    itemPrice,
    taxAmount,
    shippingAmount,
    totalAmount,
    orderStatus,
    createdAt,
    _id,
  } = order;

  const HandleDownload = () => {
    const input = document.getElementById("order_invoice");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`invoice_${order?._id}.pdf`);
    });
  };

  return (
    <>
      <div className="order-invoice my-5">
        <div className="row d-flex justify-content-center mb-5">
          <button className="btn btn-success col-md-5" onClick={HandleDownload}>
            <i className="fa fa-print"></i> Download Invoice
          </button>
        </div>
        <div id="order_invoice" className="p-3 border border-secondary">
          <header className="clearfix">
            <div id="logo">
              <img src="/images/invoice-logo.png" alt="Company Logo" />
            </div>
            <h1>INVOICE #{_id}</h1>
            <div id="company" className="clearfix">
              <div>ShopIT</div>
              <div>455 Foggy Heights, AZ 85004, US</div>
              <div>(602) 519-0450</div>
              <div>
                <a href="mailto:info@shopit.com">info@shopit.com</a>
              </div>
            </div>
            <div id="project">
              <div><span>Name:</span> {user?.name}</div>
              <div><span>Email:</span> {user?.email}</div>
              <div><span>Phone:</span> {shippingInfo?.phone}</div>
              <div>
                <span>Address:</span> {shippingInfo?.address}, {shippingInfo?.city},{" "}
                {shippingInfo?.zipCode}, {shippingInfo?.country}
              </div>
              <div><span>Date:</span> {new Date(createdAt).toLocaleString()}</div>
              <div><span>Status:</span> {paymentInfo?.status?.toUpperCase()}</div>
              <div><span>Method:</span> {paymentMethod}</div>
            </div>
          </header>
          <main>
            <table className="mt-5">
              <thead>
                <tr>
                  <th className="service">#</th>
                  <th className="desc">NAME</th>
                  <th>PRICE</th>
                  <th>QTY</th>
                  <th>TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item, index) => (
                  <tr key={index}>
                    <td className="service">{index + 1}</td>
                    <td className="desc">{item?.name}</td>
                    <td className="unit">₹{item?.price}</td>
                    <td className="qty">{item?.quantity}</td>
                    <td className="total">₹{(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="4"><b>SUBTOTAL</b></td>
                  <td className="total">₹{itemPrice?.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="4"><b>TAX</b></td>
                  <td className="total">₹{taxAmount?.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="4"><b>SHIPPING</b></td>
                  <td className="total">₹{shippingAmount?.toFixed(2)  || 0}</td>
                </tr>
                <tr>
                  <td colSpan="4" className="grand total"><b>GRAND TOTAL</b></td>
                  <td className="grand total">₹{totalAmount?.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
            <div id="notices">
              <div>NOTICE:</div>
              <div className="notice">
                A finance charge of 1.5% will be made on unpaid balances after 30 days.
              </div>
            </div>
          </main>
          <footer>
            Invoice was created electronically and is valid without a signature.
          </footer>
        </div>
      </div>
    </>
  );
}

export default Invoice;
