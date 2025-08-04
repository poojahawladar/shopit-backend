import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import DatePicker from "react-datepicker";
import Loder from '../Loder';
import "react-datepicker/dist/react-datepicker.css";
import SalesChart from "../Chart/SalesChart";
import { useLazyGetDashboardSalesQuery } from "../../Api/OrderApi";
import toast from "react-hot-toast";
function DashBoard()
{
    const [startDate, setStartDate] = useState(new Date().setDate(1));
   const [endDate, setEndDate] = useState(new Date());
  const[getDashboardSales,{error,isLoading,data}] =useLazyGetDashboardSalesQuery();  
  const submitHandler=()=>{
    getDashboardSales({
      startDate:new Date(startDate).toISOString(),
      endDate:endDate.toISOString(),
    })
  }
  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Login failed");
    }
    if(startDate && endDate && !data)
    {
      getDashboardSales({
        startDate:new Date(startDate).toISOString(),
        endDate:endDate.toISOString(),
      })
    }
  }, [error]);
  console.log(data);
  if(isLoading)  return <Loder/>
    return(
        <AdminLayout>
            <div className="d-flex justify-content-start align-items-center">
      <div className="mb-3 me-4">
        <label className="form-label d-block">Start Date</label>
        <DatePicker
        selected={startDate}
        onChange={(date) => setStartDate(date)}
        selectsStart
        startDate={startDate}
        endDate={endDate}
      />

      </div>
      <div className="mb-3">
        <label className="form-label d-block">End Date</label>
        <DatePicker
        selected={endDate}
        onChange={(date) => setEndDate(date)}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        minDate={startDate}
      />

      </div>
      <button className="btn fetch-btn ms-4 mt-3 px-5" onClick={submitHandler}>Fetch</button>
    </div>

    <div className="row pr-4 my-5">
      <div className="col-xl-6 col-sm-12 mb-3">
        <div className="card text-white bg-success o-hidden h-100">
          <div className="card-body">
            <div className="text-center card-font-size">
              Sales
              <br />
              <b>{data?.sales}</b>
            </div>
          </div>
        </div>
      </div>

      <div className="col-xl-6 col-sm-12 mb-3">
        <div className="card text-white bg-danger o-hidden h-100">
          <div className="card-body">
            <div className="text-center card-font-size">
              Orders
              <br />
              <b>{data?.totalNumOrders}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div style={{ height: '400px' }}>
  <SalesChart salesData={data?.salesData || []} />
</div>
    
    <div className="mb-5"></div>
        </AdminLayout>
    )
}
export default  DashBoard;