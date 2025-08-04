import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

import {
    useDeleteProductImageMutation,
  useGetproductDtailsQuery,
  useUpdateProductImagesMutation,
} from "../../Api/productApi";
import AdminLayout from "./AdminLayout";

function UploadImages() {
  const fileInputRef = useRef();
  const params = useParams();
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [imagesPreview, setImagesPreview] = useState([]);
  const [uploadImages, setUploadImages] = useState([]);

  const {
    data,
    refetch, // ✅ Add this to trigger re-fetch after upload
  } = useGetproductDtailsQuery(params?.id, {
    refetchOnMountOrArgChange: true,
  });

  const [updateProductImages, { isLoading, error, isSuccess }] =useUpdateProductImagesMutation();
   const [deleteProductImage,{isLoading:isDeleteLoading,error:deleteError}]=useDeleteProductImageMutation();
  // Load product images from DB
  useEffect(() => {
    if (data?.product) {
      setUploadImages(data.product.images || []);
    }
  }, [data]);

  // Handle upload success/error
  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Failed to upload images");
    }
    if (deleteError) {
        toast.error(deleteError?.data?.message || "Failed to upload images");
      }
    if (isSuccess) {
      setImagesPreview([]);
      setImages([]);
      toast.success("Images uploaded successfully");

      refetch(); // ✅ Refresh uploaded image list from server

      setTimeout(() => {
        navigate("/admin/products");
      }, 1500); // ✅ Optional delay so user sees the new images
    }
  }, [error, isSuccess, navigate, refetch,deleteError]);

  const onChange = (e) => {
    const files = Array.from(e.target.files);
    setImages([]);
    setImagesPreview([]);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setImages((prev) => [...prev, reader.result]);
          setImagesPreview((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handlePreviewDelete = (img) => {
    setImages((prev) => prev.filter((i) => i !== img));
    setImagesPreview((prev) => prev.filter((i) => i !== img));
  };

  const handleResetFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  const deleteImage = async (imgId) => {
    console.log("Deleting image with public_id:", imgId);
  
    try {
      const response = await deleteProductImage({
        id: params?.id,
        body: { imgId },
      });
  
      if (response.status === 200) {
        // Success: Update the frontend state to remove the image
        setUploadImages((prevImages) =>
          prevImages.filter((img) => img.public_id !== imgId)
        );
        toast.success("Image deleted successfully!");
      } else {
        toast.error("Failed to delete image. Server error.");
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image.");
    }
  };
  
  
  
  
  

  const submitHandler = (e) => {
    e.preventDefault();
    if (!images.length) {
      toast.error("Please select at least one image");
      return;
    }

    updateProductImages({ id: params?.id, body: { images } });
  };

  return (
    <AdminLayout>
      <div className="row wrapper">
        <div className="col-10 col-lg-8 mt-5 mt-lg-0">
          <form
            className="shadow rounded bg-body"
            encType="multipart/form-data"
            onSubmit={submitHandler}
          >
            <h2 className="mb-4">Upload Product Images</h2>

            <div className="mb-3">
              <label htmlFor="customFile" className="form-label">
                Choose Images
              </label>
              <div className="custom-file">
                <input
                  ref={fileInputRef}
                  type="file"
                  name="product_images"
                  className="form-control"
                  id="customFile"
                  onClick={handleResetFile}
                  multiple
                  onChange={onChange}
                />
              </div>

              {/* New image previews */}
              {imagesPreview.length > 0 && (
                <div className="new-images my-4">
                  <p className="text-warning">New Images:</p>
                  <div className="row mt-4">
                    {imagesPreview.map((img, idx) => (
                      <div className="col-md-3 mt-2" key={idx}>
                        <div className="card">
                          <img
                            src={img}
                            alt="Preview"
                            className="card-img-top p-2"
                            style={{ width: "100%", height: "80px" }}
                          />
                          <button
                            type="button"
                            className="btn btn-block btn-danger cross-button mt-1 py-0"
                            style={{
                              backgroundColor: "#dc3545",
                              borderColor: "#dc3545",
                            }}
                            onClick={() => handlePreviewDelete(img)}
                          >
                            <i className="fa fa-times"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Existing uploaded images from server */}
              {uploadImages?.length > 0 && (
                <div className="uploaded-images my-4">
                  <p className="text-success">Product Uploaded Images:</p>
                  <div className="row mt-1">
                    {uploadImages.map((img, idx) => (
                      <div className="col-md-3 mt-2" key={img?.public_id || idx}>
                        <div className="card">
                          <img
                            src={img?.url}
                            alt="Uploaded"
                            className="card-img-top p-2"
                            style={{ width: "100%", height: "80px" }}
                          />
                          <button
                            className="btn btn-block btn-danger cross-button mt-1 py-0"
                            style={{
                              backgroundColor: "#dc3545",
                              borderColor: "#dc3545",
                            }}
                            
                            type="button"
                            disabled={isLoading || isDeleteLoading}
                            onClick={()=>deleteImage(img?.public_id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn w-100 py-2"
              disabled={isLoading || isDeleteLoading}
              id="register_button"
            >
              {isLoading ? "Uploading..." : "Upload"}
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}

export default UploadImages;
