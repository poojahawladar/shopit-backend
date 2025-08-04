import React from 'react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router-dom';
import { useGetproductsQuery } from "../Api/Productapi.js";
import Filter from './Filter.jsx';
import Loder from './Loder.jsx';
import Metadata from "./Metadata";
import Custompagination from './Product/Custompagination.jsx';
import ProductItem from "./Product/ProductItem.jsx";

function Home() {
  let[Serachparams]=useSearchParams();
  const page=Serachparams.get("page")||1;
  const keyword=Serachparams.get("keyword")||"";
  const min=Serachparams.get("min"); // send value to backend
  const max=Serachparams.get("max");
  const category=Serachparams.get("category");
  const rating=Serachparams.get("rating");
  const params={page,keyword};
  min !==null && (params.min=min);
  max !==null && (params.max=max);
  category !==null && (params.category=category);
  rating !==null && (params.rating=rating);
  
  const { data, isLoading, error,isError } = useGetproductsQuery(params);
  
  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message);
    }
  }, [isError]);
  const Columsize=keyword ?4 : 3;
  if(isLoading) return <Loder/>



  return (
    <>
      <Metadata title={"By Online Product"} />
      <div className="row">
        {
          keyword && (
            <div className="col-6 col-md-3 mt-5">
             <Filter/>
            </div>
          )
        }
        <div className={keyword? "col-6 col-md-9":"col:6 col-md-12"}>
        <h1 id="products_heading" className='text-secondary' >
   {   keyword ?`${data?.products?.length} Product Found With Keyword:${keyword} `: "Latest Products"}</h1>

        <section id="products" className="mt-5">
          <div className="row"> {/* This row handles the grid system */}
            {data?.products?.map((product) => (
              <ProductItem key={product._id} product={product} Columsize={Columsize} />
            ))}
          </div>
          
        </section>
        </div>
        <Custompagination resPerPage={data?.resPerPage} filtercount={data?.filtercount}/>
      </div>
    </>
  );
}

export default Home;
