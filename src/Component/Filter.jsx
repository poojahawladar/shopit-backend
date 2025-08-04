import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../Constants/constant';
import { getPriceQueryParams } from './helpers/Helpers';
import StarRatings from 'react-star-ratings';
function Filter() {
    const [min,setmin]=useState(0);
    const [max,setmax]=useState(0);
    const Navigate=useNavigate();
    let[ searchParams]=useSearchParams();

 useEffect(()=>{
   searchParams.has("min") && setmin(searchParams.get("min"));
   searchParams.has("max") && setmax(searchParams.get("max"));
 },[])
    
    const handleButtonClick=(e)=>{
        e.preventDefault();
        // handle price filter
        searchParams=getPriceQueryParams(searchParams,"min",min);
        searchParams=getPriceQueryParams(searchParams,"max",max);
        const path = window.location.pathname + "?" + searchParams.toString();

        Navigate(path);
   
    }
    //handle catgory &ratings filter
    const handleClick=(checkbox)=>{
      const checkboxes=document.getElementsByName(checkbox.name);
     checkboxes.forEach((item)=>{
      
        if(item !== checkbox) item.checked=false;
      }
     )
     if(checkbox.checked === false)
     {
       if(searchParams.has(checkbox.name))
       {
         searchParams.delete(checkbox.name);
         const path=window.location.pathname+"?"+searchParams.toString();
         Navigate(path);
       }
           
     }else{
       if(searchParams.has(checkbox.name))
       {
         searchParams.set(checkbox.name,checkbox.value);
       }
       else{
        searchParams.append(checkbox.name,checkbox.value);
       }
       const path=window.location.pathname+"?"+searchParams.toString();
       Navigate(path);
     }
    }
    const defaultCheckHandler=(checkboxType,checkboxValue)=>{
      const value=searchParams.get(checkboxType);
      if(checkboxValue === value) return true;
      return false;

    }
  return (
    <div className="border p-3 filter">
      <h3>Filters</h3>
      <hr />
      <h5 className="filter-heading mb-3">Price</h5>
      <form
        id="filter_form"
        className="px-2"
        action="your_action_url_here"
        method="get"
        onSubmit={handleButtonClick}
      >
        <div className="row">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="0"
              name="min"
              
              onChange={(e)=>{setmin(e.target.value)}}
            />
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="0"
              name="max"
         
              onChange={(e)=>{setmax(e.target.value)}}
            />
          </div>
          <div className="col">
            <button type="submit" className="btn btn-primary">GO</button>
          </div>
        </div>
      </form>
      <hr />
      <h5 className="mb-3">Category</h5>
{PRODUCT_CATEGORIES?.map((category)=>{
  return (<div className="form-check">
  <input
    className="form-check-input"
    type="checkbox"
    name="category"
    id="check4"
    defaultChecked={defaultCheckHandler("category", category)}
    value={category}
    onClick={(e)=>{handleClick(e.target)}}
  />
  <label className="form-check-label" for="check4"> {category} </label>
</div>)
})}

      <hr />
      <h5 className="mb-3">Ratings</h5>
      {[5,4,3,2,1].map((rating) => (
  <div className="form-check" key={rating}>
    <input
      className="form-check-input"
      type="checkbox"
      name="rating" // 🔁 Ensure consistent name
      id={`rating-${rating}`}
      value={rating}
      defaultChecked={defaultCheckHandler("rating", rating.toString())}
      onClick={(e) => handleClick(e.target)}
    />
    <label className="form-check-label" htmlFor={`rating-${rating}`}>
      <StarRatings
        rating={rating}
        starRatedColor="orange"
        numberOfStars={5}
        name="rating"
        starDimension="21px"
        starSpacing="1px"
      />
    </label>
  </div>
))}

     
      
    </div>
  )
}

export default Filter;