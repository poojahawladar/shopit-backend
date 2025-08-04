import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Pagination from "react-js-pagination";
function Custompagination({resPerPage,filtercount}) {
   const[curentpage,setcurentpage]=useState();
    let [Serachparams]=useSearchParams();
 const Navigate=useNavigate();
 const page=Number(Serachparams.get('page')) || 1;
 const setcurrentPageNo=(pageNumber)=>{
     if(Serachparams.has("page"))
     {
         Serachparams.set("page",pageNumber);

     }else{
         Serachparams.append("page",pageNumber);
     }

     const path=window.location.pathname+ "?" +Serachparams.toString();
     Navigate(path);

 }
useEffect(()=>{
    setcurentpage(page);
},[page]);
    return (
    <div className='d-flex justify-content-center my-5'>{filtercount >resPerPage && (
        <Pagination
        activePage={curentpage}
        itemsCountPerPage={resPerPage}
        totalItemsCount={filtercount}
        onChange={setcurrentPageNo}
        nextPageText={"Next"}
        prevPageText={"Prev"}
        firstPageText={"First"}
        lastPageText={"Last"}
        itemClass="page-item"
        linkClass='page-link'
      />
    )}</div>
  )
}

export default Custompagination