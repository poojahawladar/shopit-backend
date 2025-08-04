import { configureStore, createReducer, Tuple } from '@reduxjs/toolkit'
import { useReducer } from 'react';


import { authApi } from '../src/Api/authApi.js';
import { productApi } from '../src/Api/productApi.js';
import {userApi} from "../src/Api/userApi.js";
import userReducer from "../Redux/Features/userSlice.js"
import cartReducer from "../Redux/Features/cartSlice.js"
import { orderApi } from '../src/Api/OrderApi.js';
// configureStore:Simplifies creating a Redux store

//Automatically sets up Redux DevTools
 export const store=configureStore({//This is a helper from Redux Toolkit that simplifies setting up a Redux store with good defaults.
  reducer: {//Takes the current state and an action, andReturns the new state.Manages the API state (loading, data, errors) f


     auth :userReducer,
     cart:cartReducer,
      [productApi.reducerPath]:productApi.reducer,
      [authApi.reducerPath]:authApi.reducer,
      [userApi.reducerPath]:userApi.reducer,
      [orderApi.reducerPath]:orderApi.reducer
    },
  middleware:(getdefaultMiddleware)=>
  
  getdefaultMiddleware().concat([productApi.middleware,authApi.middleware,userApi.middleware,orderApi.middleware]),//Redux middleware lets you intercept actions. RTK Query provides middleware for handling API caching, fetching, etc.
/*  getdefaultMiddleware:Middleware lets you intercept actions before they reach the reducers. You’re adding RTK Query’s middleware for:

Handling API calls

Automatically caching data

Refetching or updating when needed*/
 
});

/*Manages global state Uses RTK Query to handle API calls (authApi, productApi, userApi)

Adds special middleware to handle things like data fetching, caching, and loading states*/