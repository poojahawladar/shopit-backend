import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetproductDtailsQuery } from '../../Api/Productapi';
import './ProductDetails.css';
import toast from 'react-hot-toast';
import Loder from '../Loder';
import { Link } from 'react-router-dom';
import StarRatings from 'react-star-ratings';
import { useDispatch, useSelector } from 'react-redux';
import { setCartItem } from '../../../Redux/Features/cartSlice';
import NewReview from '../../../Reviews/NewReview';
import ListReview from '../../../Reviews/ListReview';


function ProductDetails() {
  const { isAuthicated } = useSelector((state) => state.auth);
    const params=useParams();
    const dispatch=useDispatch();
    const[quantity,setQuantity]=useState(1);
    const  {data,isLoading,isError,error}=useGetproductDtailsQuery(params?.id);
    const product=data?.product;
    const [activeimg,setactiveimg]=useState('');
useEffect(()=>{
  setactiveimg(product?.images?.[0]?.url ? product.images[0].url : "/images/default_product.png");

},[product]);

const setItemToCart=()=>{
  const cartItem={
    product:product?._id,
    name:product?.name,
    price:product?.price,
    image:product?.images[0]?.url,
    stock:product?.stock,
    quantity

  };
  dispatch(setCartItem(cartItem));
  toast.success("item added to cart");
  console.log(cartItem);
}

const increaseQuantity=()=>{
  const count=document.querySelector(".count");
  if(count.valueAsNumber >= product?.stock) return;
  
     const qty=count.valueAsNumber+1;
     setQuantity(qty);
  

}
const decreaseQuantity=()=>{
  const count=document.querySelector(".count");
  if(count.valueAsNumber <= 1) return;
  
     const qty=count.valueAsNumber-1;
     setQuantity(qty);
  

}
    useEffect(() => {
        if (isError) {
          toast.error(error?.data?.message);
        }
      }, [isError]);
      if(isLoading) return <Loder/>
  return (
    <div className="container mt-5">
      <div className="row d-flex justify-content-around">
        {/* Left Column - Product Image */}
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
          <div className="p-3">
            <img
              className="d-block w-100"
              src={activeimg}
              alt="Product"
              width="340"
              height="390"
            />
          </div>

          <div className="row g-2 mt-3">
  {product?.images?.map((img, index) => (
    <div className="col-auto" key={index}>
      <a role="button">
        <img
          className={`border rounded p-2 cursor-pointer ${img.url === activeimg ? "border-warning":""}`}
          height="100"
          width="100"
          src={img?.url}
          onClick={(e)=>{
            setactiveimg(img.url)}}
          alt={`product-thumbnail-${index}`}
        />
      </a>
    </div>
  ))}
</div>


        </div>

        {/* Right Column - Product Info */}
        <div className="col-12 col-lg-5 mt-5">
          <h3>{product?.name}</h3>
          <p id="product_id">{product?._id}</p>
          <hr />

          {/* Ratings */}
          <div className="d-flex">
          <StarRatings
  rating={product?.rating}         // 👍 Correct
  starRatedColor="black"
  numberOfStars={5}
  name="rating"
  starDimension="26px"
  starSpacing="1px"
/>
            <span id="no-of-reviews" className="pt-1 ps-2">({product?.numofReviews} Reviews)</span>
          </div>

          <hr />
          <p id="product_price">${product?.price}</p>

          {/* Quantity Controls */}
          <div className="stockCounter d-inline">
            <span className="btn btn-danger minus" onClick={decreaseQuantity}>-</span>
            <input
              type="number"
              className="form-control count d-inline"
              value={quantity}
              readOnly
            />
            <span className="btn btn-primary plus" onClick={increaseQuantity}>+</span>
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            id="cart_btn"
            className="btn  d-inline ms-4"
            disabled={product?.stcok <= 0}
            onClick={setItemToCart}
          >
            Add to Cart
          </button>

          <hr />

          <p>
  Status: <span id="stock_status" className={product?.stock > 0 ? "greenColor" : "redColor"}>
    {product?.stock > 0 ? "In Stock" : "Out Of Stock"}
  </span>
</p>


          <hr />

          {/* Description */}
          <h4 className="mt-2">Description:</h4>
          <p>
          {product?.description}
          </p>

          <hr />
          <p id="product_seller" className="mb-3">Sold by: <strong>{product?.seller}</strong></p>

          {/* Review Message */}
         {isAuthicated ? <NewReview  productId={product?._id}/> : <div className="alert alert-danger my-5" role="alert">
            Login to post your review.
          </div>}
         
        </div>
      </div>
      {product?.reviews?.length >0 && <ListReview reviews={product?.reviews}/>}
    </div>
  );
}

export default ProductDetails;
