import React, { useEffect, useMemo } from "react";
import { useDeleteProductMutation, useGetAdminProductsQuery } from "../../Api/productApi";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Loder from "../Loder";
import AdminLayout from "./AdminLayout";
import { useTable, useSortBy } from "react-table";
import "./table.css"; // Optional: For custom styles

function ListProduct() {
  const { data, isLoading, error } = useGetAdminProductsQuery();
  const [deleteProduct,{isLoading:isDeleting,error:deleteError,success}]=useDeleteProductMutation();
  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Failed to fetch products");
    }
    if (deleteError) {
      toast.error(deleteError?.data?.message || "Failed to fetch products");
    }
    
  }, [error,deleteError]);

  const deleteProductHandler = async (id) => {
    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted successfully");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete product");
    }
  };
  
  const columns = useMemo(() => [
    {
      Header: "ID",
      accessor: "id",
    },
    {
      Header: "Name",
      accessor: "name",
    },
    {
      Header: "Price",
      accessor: "price",
    },
    {
      Header: "Stock",
      accessor: "stock",
    },
    {
      Header: "Actions",
      accessor: "actions",
      disableSortBy: true,
    },
  ], []);

  const rows = useMemo(() => {
    return data?.products?.map(product => ({
      id: product._id,
      name: product?.name?.substring(0, 20),
      price: `₹${product.price}`,
      stock: product.stock,
      actions: (
        <div className="d-flex gap-2">
          <Link to={`/admin/product/${product._id}`} className="btn btn-outline-primary btn-sm">
            <i className="fa fa-pencil"></i>
          </Link>
          <Link to={`/admin/product/${product._id}/upload_images`} className="btn btn-outline-success btn-sm">
            <i className="fa fa-image"></i>
          </Link>
          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteProductHandler(product?._id)} disabled={isDeleting}>

    
            <i className="fa fa-trash"></i>
          </button>
        </div>
      ),
    })) || [];
  }, [data]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows: tableRows,
    prepareRow,
  } = useTable({ columns, data: rows }, useSortBy);

  if (isLoading) return <Loder />;

  return (
    <AdminLayout>
      <div className="container mt-4">
        <h2>All Products</h2>
        <table className="table table-bordered" {...getTableProps()}>
          <thead className="thead-light">
            {headerGroups.map(headerGroup => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="text-center"
                  >
                    {column.render("Header")}
                    <span>
                      {column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {tableRows.map(row => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map(cell => (
                    <td className="text-center" {...cell.getCellProps()}>
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default ListProduct;
