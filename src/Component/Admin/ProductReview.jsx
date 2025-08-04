import React, { useState, useMemo } from "react";
import AdminLayout from "./AdminLayout";
import {
    useDeleteReviewMutation,
    useLazyGetAdminProductReviewQuery,
} from "../../Api/productApi";
import toast from "react-hot-toast";
import Loder from "../Loder"; // Optional loader component

function ProductReview() {
  const [productId, setProductId] = useState("");
  const [trigger, { data: reviewData, isLoading, error }] =
  useLazyGetAdminProductReviewQuery();

const [deleteReview,{isLoading:isDeleteLoading,error:isError}]=useDeleteReviewMutation();
  const submitHandler = (e) => {
    e.preventDefault();
    if (!productId.trim()) {
      toast.error("Please enter a valid product ID");
      return;
    }
    trigger(productId.trim());
  };

  const handleDelete = async (id) => {
    try {
      await deleteReview({ productId, id }).unwrap();
      toast.success("Review deleted");
  
      // Trigger refetch for reviews
      trigger(productId.trim()); // Ensure the correct product ID is passed
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };
  

  const reviews = reviewData?.reviews || [];

  return (
    <AdminLayout>
      <div className="row justify-content-center my-5">
        <div className="col-6">
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label htmlFor="productId_field" className="form-label">
                Enter Product ID
              </label>
              <input
                type="text"
                id="productId_field"
                className="form-control"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2">
              Search
            </button>
          </form>
        </div>
      </div>

      {isLoading && <Loder />}
      {error && (
        <p className="text-danger text-center">Failed to fetch reviews</p>
      )}

      {reviews.length > 0 && (
        <>
          <h5 className="mt-3 text-center">
            Product Reviews for: <b>{productId}</b>
          </h5>
          <table className="table table-bordered table-striped mt-4">
            <thead>
              <tr>
                <th>Review Id</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((rev) => (
                <tr key={rev._id}>
                  <td>{rev?.user?.name || "N/A"}</td>
                  <td>{rev.rating}</td>
                  <td>{rev.comment}</td>
                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(reviews?._d)}
                    >
                      <i className="fa fa-trash" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {reviews.length === 0 && productId && !isLoading && !error && (
        <p className="text-center text-warning">No reviews found.</p>
      )}
    </AdminLayout>
  );
}

export default ProductReview;
