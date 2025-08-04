import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { calculateOrder } from "../helpers/Helpers";
import CheckoutStep from "./CheckoutStep";
function ConfirmOrder()
{
    const { cartItem, ShippingInfo } = useSelector((state) => state.cart);
   const{user}=useSelector((state)=>state.auth);
 const { itemPrice,
    shippingPrice,
    taxPrice,
    totalPrice}=calculateOrder(cartItem);
 {

 }
    return(
        <>
        <CheckoutStep Shipping confirmOrder/>
        <div class="row d-flex justify-content-between">
      <div class="col-12 col-lg-8 mt-5 order-confirm">
        <h4 class="mb-3">Shipping Info</h4>
        <p><b>Name:</b> {user?.name}</p>
        <p><b>Phone:</b> {ShippingInfo?.phone}</p>
        <p class="mb-4">
          <b>Address:</b>{ShippingInfo?.address},{ShippingInfo?.city},{ShippingInfo?.zipCode},{ShippingInfo?.country}.
        </p>

        <hr />
        <h4 class="mt-4">Your Cart Items:</h4>
        {cartItem?.map((item) => {
  return (
    <React.Fragment key={item.product}>
      <hr />
      <div className="cart-item my-1">
        <div className="row">
          <div className="col-4 col-lg-2">
            <img
              src={item.image}
              alt={item.name}
              height="45"
              width="65"
            />
          </div>

          <div className="col-5 col-lg-6">
            <Link to={`/products/${item.product}`}>{item.name}</Link>
          </div>

          <div className="col-4 col-lg-4 mt-4 mt-lg-0">
            <p>{item.quantity} x ${item.price} = <b>${(item.quantity * item.price).toFixed(2)}</b></p>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
})}

       
      </div>

      <div class="col-12 col-lg-3 my-4">
        <div id="order_summary">
          <h4>Order Summary</h4>
          <hr />
          <p>Subtotal: <span class="order-summary-values">{itemPrice}</span></p>
          <p>Shipping: <span class="order-summary-values">{shippingPrice}</span></p>
          <p>Tax: <span class="order-summary-values">{taxPrice}</span></p>

          <hr />

          <p>Total: <span class="order-summary-values">{totalPrice}</span></p>

          <hr />
          <a href="/payment" id="checkout_btn" class="btn btn-primary w-100">
            Proceed to Payment
          </a>
        </div>
      </div>
    </div>
    </>
    )
}
export default ConfirmOrder;