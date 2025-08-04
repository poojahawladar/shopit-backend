import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userApi } from "./userApi";
//RTK Query is a powerful data fetching and caching tool. It is designed to simplify common cases for loading data in a web application, eliminating the need to hand-write data fetching & caching logic yourself.
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }), // ✅ Corrected here
  endpoints: (builder) => ({
    register: builder.mutation({ // using for post method
        query(body)
        {
            return{
                url:"/register",
                method:"POST",
                body,

            }
        },
      

    }),
   
    login: builder.mutation({ // using for post method
        query(body)
        {
            return{
                url:"/login",
                method:"POST",
                body,
            }
        },
        async onQueryStarted(args,{dispatch,queryFulfilled})
        {
            try{
                await queryFulfilled;
                await dispatch(userApi.endpoints.getMe.initiate(null));
    }catch(error)
    {
     console.log(error);
    }
        }

    }),

    logout:builder.query({
        query:()=>"/logout",
    }),
    
    
  
  }),
});
/// auto-generated based on the defined endpoints
export const {useLoginMutation ,useRegisterMutation,useLazyLogoutQuery} = authApi;
