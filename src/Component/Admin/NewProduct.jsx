import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useCreateProductMutation } from "../../Api/productApi";
import { PRODUCT_CATEGORIES } from "../../Constants/constant";
import AdminLayout from "./AdminLayout";
function NewProduct()
{

    const navigate=useNavigate();
    const [product,setProduct]=useState({
        name:"",
        description:"",
        price:"",
        category:"",
        stock:"",
        seller:"",
    })
    const [createProduct,{isLoading,error,isSuccess}]=useCreateProductMutation();
    useEffect(() => {
        if (error) {
          toast.error(error?.data?.message || "Failed to fetch products");
        }
        if(isSuccess)
        {
            toast.success("product Created")
            navigate("/admin/products");
           
        }
      }, [error,isSuccess]);

    const{name,description,price,category,stock,seller}=product;
    const onChange=(e)=>
    {
        setProduct({...product,[e.target.name]:e.target.value})

    }
    const submitHandler=(e)=>{
        e.preventDefault();
       createProduct(product);
    }
    return(
        <>
        <AdminLayout>
         <div class="row wrapper">
      <div class="col-10 col-lg-10 mt-5 mt-lg-0" >
        <form class="shadow rounded bg-body" onSubmit={submitHandler}>
          <h2 class="mb-4">New Product</h2>
          <div class="mb-3">
            <label for="name_field" class="form-label"> Name </label>
            <input
              type="text"
              id="name_field"
              class="form-control"
              name="name"
              value={name}
              onChange={onChange}
            />
          </div>

          <div class="mb-3">
            <label for="description_field" class="form-label">
              Description
            </label>
            <textarea
              class="form-control"
              id="description_field"
              rows="8"
              name="description"
              value={description}
              onChange={onChange}
            ></textarea>
          </div>

          <div class="row">
            <div class="mb-3 col">
              <label for="price_field" class="form-label"> Price </label>
              <input
                type="text"
                id="price_field"
                class="form-control"
                name="price"
                value={price}
                onChange={onChange}
              />
            </div>

            <div class="mb-3 col">
              <label for="stock_field" class="form-label"> Stock </label>
              <input
                type="number"
                id="stock_field"
                class="form-control"
                name="stock"
                value={stock}
                onChange={onChange}
              />
            </div>
          </div>
          <div class="row">
            <div class="mb-3 col">
              <label for="category_field" class="form-label"> Category </label>
              <select class="form-select" id="category_field" name="category"
              value={category}
              onChange={onChange}>
                  {PRODUCT_CATEGORIES?.map((category)=>( <option value={category} key={category}>{category}</option>))}
               
               
              </select>
            </div>
            <div class="mb-3 col">
              <label for="seller_field" class="form-label"> Seller Name </label>
              <input
                type="text"
                id="seller_field"
                class="form-control"
                name="seller"
                value={seller}
                onChange={onChange}
              />
            </div>
          </div>
          <button type="submit" class="btn w-100 py-2" disabled={isLoading}>{isLoading?"Creating...":"CREATE"}</button>
        </form>
      </div>
    </div>
    </AdminLayout>
        </>
    )
}
export default NewProduct;