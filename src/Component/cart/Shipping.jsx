import React, { useEffect, useState } from "react";
import {  countries  } from 'countries-list'
import { useDispatch, useSelector } from "react-redux";
import { saveShippingInfo } from "../../../Redux/Features/cartSlice";
import { useNavigate } from "react-router-dom";
import CheckoutStep from "./CheckoutStep";
function Shipping()
{
    const dispatch=useDispatch();
    const continentsList=Object.values(countries);
    const[ address,setAddress]=useState('');
    const [city,setCity]=useState("");
    const[zipCode,setZipCode]=useState("");
    const[phone,setPhoneNo]=useState("");
    const[country,setCountry]=useState("");
    const {ShippingInfo}=useSelector((state)=>state.cart)
   const Navigate=useNavigate();
    const submitHandler=(e)=>{
        e.preventDefault();
        dispatch(saveShippingInfo({address,city,phone,zipCode,country}));
        Navigate("/confirmorder");
    }
    useEffect(() => {
        if (ShippingInfo) {
          setAddress(ShippingInfo?.address || "");
          setCity(ShippingInfo?.city || "");
          setPhoneNo(ShippingInfo?.phone || "");
          setZipCode(ShippingInfo?.zipCode || "");
          setCountry(ShippingInfo?.country || "");
        }
      }, []);
   
    return(
        
     <>
    <CheckoutStep Shipping/>
        <div className="row wrapper mb-5">
           
      <div className="col-10 col-lg-5">
        <form
          className="shadow rounded bg-body"
          action="your_submit_url_here"
           onSubmit={submitHandler}
        >
          <h2 className="mb-4">Shipping Info</h2>
          <div className="mb-3">
            <label for="address_field" className="form-label">Address</label>
            <input
              type="text"
              id="address_field"
              className="form-control"
              name="address"
              value={address}
              onChange={(e)=>{setAddress(e.target.value)}}
              required
            />
          </div>

          <div className="mb-3">
            <label for="city_field" className="form-label">City</label>
            <input
              type="text"
              id="city_field"
              className="form-control"
              name="city"
              value={city}
              onChange={(e)=>{setCity(e.target.value)}}
              required
            />
          </div>

          <div className="mb-3">
            <label for="phone_field" className="form-label">Phone No</label>
            <input
              type="tel"
              id="phone_field"
              className="form-control"
              name="phoneNo"
              value={phone}
              onChange={(e)=>setPhoneNo(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label for="postal_code_field" className="form-label"
              >Zip Code</label
            >
            <input
              type="number"
              id="postal_code_field"
              className="form-control"
              name="postalCode"
              value={zipCode}
              onChange={(e)=>setZipCode(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label for="country_field" className="form-label">Country</label>
            <select
  id="country_field"
  className="form-select"
  name="country"
  value={country}
  onChange={(e) => setCountry(e.target.value)}
  required
>
  <option value="">Select Country</option>
  {continentsList?.map((country) => (
    <option key={country.name} value={country.name}>
      {country.name}
    </option>
  ))}
</select>
          </div>

          <button id="shipping_btn" type="submit" className="btn w-100 py-2">
            CONTINUE
          </button>
        </form>
      </div>
    </div></>
    
)}
export default Shipping;