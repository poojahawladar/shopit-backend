import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useCreateNewOrderMutation, useStripeCheckoutSessionMutation } from "../../Api/OrderApi";
import { calculateOrder } from "../helpers/Helpers";
import CheckoutStep from "./CheckoutStep";

function Payment() {
  const [method, setMethod] = useState("");
  const { cartItem, ShippingInfo } = useSelector((state) => state.cart);
const [createNewOrder,{isLoading,error,isSuccess}]=useCreateNewOrderMutation();
const Navigate=useNavigate();
const [stripeCheckoutSession,{data:checkOutData}]=useStripeCheckoutSessionMutation();
useEffect(()=>{


  if(checkOutData)
  {
    window.location.href=checkOutData?.url;
  }
},[checkOutData]);

useEffect(()=>{
  if(error)
  {
    toast.error(error?.data?.message);
  }
  if(isSuccess)
  {
    Navigate("/me/orders?order_success=true");
  }
},[error,isSuccess]);


const { itemPrice,
    shippingPrice,
    taxPrice,
    totalPrice}=calculateOrder(cartItem); 

useEffect(()=>{
    if(error)
    {
        toast.error(error?.data?.message)
    }
    if(isSuccess)
    {
    Navigate("/me/orders?order_success=true");
    }
},[error, isSuccess, Navigate])
    const SubmitHandler = (e) => {
    e.preventDefault();
 
    console.log("Selected method:", method); // DEBUG
console.log(ShippingInfo);
    if (method === "COD") {
     const OrderData={
        shippingInfo: ShippingInfo, // ✅ match backend field name
        orderItems: cartItem,
              itemPrice,
  taxAmount: taxPrice,
  shippingAmount: shippingPrice,
  totalAmount: totalPrice,
  paymentMethod: "COD",
  paymentInfo: {
    status: "Not Paid",
  },
        
       

     }
     console.log("OrderData:", OrderData);
     createNewOrder(OrderData);
    } else if (method === "CARD") {
      const OrderData={
        shippingInfo: ShippingInfo, // ✅ match backend field name
        orderItems: cartItem,
        itemPrice,
        taxAmount: taxPrice,
            shippingAmount: shippingPrice,
             totalAmount: totalPrice,
     }
     try {
      stripeCheckoutSession(OrderData);
    } catch (err) {
      console.error("Stripe session error:", err);
      toast.error("Stripe checkout session failed.");
    }
    } else {
      alert("Please select a payment method");
    }
  };

  return (
    <>
      <CheckoutStep Shipping confirmOrder payment />
      <div className="row wrapper">
        <div className="col-10 col-lg-5">
          <form
            className="shadow rounded bg-body p-4"
            onSubmit={SubmitHandler}
          >
            <h2 className="mb-4">Select Payment Method</h2>

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="radio"
                name="payment_mode"
                id="codradio"
                value="COD"
                onChange={(e) => setMethod(e.target.value)}
              />
              <label className="form-check-label" htmlFor="codradio">
                Cash on Delivery
              </label>
            </div>

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="radio"
                name="payment_mode"
                id="cardradio"
                value="CARD"
                onChange={(e) => setMethod(e.target.value)}
              />
              <label className="form-check-label" htmlFor="cardradio">
                Card - VISA, MasterCard
              </label>
            </div>

            <button
              id="shipping_btn"
              type="submit"
              className="btn btn-primary py-2 w-100"
            >
              CONTINUE
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Payment;
