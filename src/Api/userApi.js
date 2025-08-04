import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setIsAuthicated, setLoading, setUser } from "../../Redux/Features/userSlice";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }),
  tagTypes:["User","AdminUser"],
  endpoints: (builder) => ({
    getMe: builder.query({
      query: () => "/me",
      transformResponse: (result) => result.users, // Ensure result has `.user`
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log("User data:", data);
          dispatch(setUser(data));
          dispatch(setIsAuthicated(true));
          dispatch(setLoading(false));

        } catch (error) {
          dispatch(setLoading(false));
          console.log("onQueryStarted error:", error);
        }
      },
      providesTags:["User"]
    }),

    updateUser :builder.mutation({
      query(body)
      {
        return {
          url:"/me/update",
          method:"PUT",
          body
        }
    
      },
      invalidatesTags:["User"]
      
    }),
    upload_avatar :builder.mutation({
      query(body)
      {
        return {
          url:"/me/upload_avatar",
          method:"PUT",
          body
        }
    
      },
      invalidatesTags:["User"]
      
    }),
    update_password :builder.mutation({
      query(body)
      {
        return {
          url:"/password/update",
          method:"PUT",
          body

          
        }
    
      },
      invalidatesTags:["User"]
      
    }),
    forgot_password :builder.mutation({
      query(body)
      {
        return {
          url:"/password/forgot",
          method:"POST",
          body

          
        }
    
      },
      invalidatesTags:["User"]
      
    }),
    resetPassword :builder.mutation({
      query({token,body})
      {
        return {
          url:`/password/reset/${token}`,
          method:"PUT",
          body

     
        }
    
      },
      invalidatesTags:["User"]
      
    }),
    getAdminUser: builder.query({
      query: (id) => `/admin/users`, // ✅ Match backend
      providesTags: ["AdminUsers"],
    }),
    getUserDetails: builder.query({
      query: (id) => `/admin/users/${id}`, // ✅ Match backend
     providesTags:['AdminOrders']
    }),
    adminUpdateUser :builder.mutation({
      query({id,body})
      {
        return {
          url:`/admin/users/${id}`,
          method:"PUT",
          body
     
        }
    
      },
      invalidatesTags:["AdminUser"]
      
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User","AdminUser"],
    }),
  
  }),
});

export const {useDeleteUserMutation,useAdminUpdateUserMutation,useGetUserDetailsQuery,useGetAdminUserQuery, useGetMeQuery ,useUpdateUserMutation,useUpload_avatarMutation,useUpdate_passwordMutation,useForgot_passwordMutation,useResetPasswordMutation} = userApi;
