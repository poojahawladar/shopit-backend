// slice is collection of reducer logic
import { createSlice } from "@reduxjs/toolkit";

import { act } from "react";
const initialState ={
   
    cartItem:localStorage.getItem("cartItem")?JSON.parse(localStorage.getItem("cartItem")):[],
    ShippingInfo:localStorage.getItem("shippingInfo")?JSON.parse(localStorage.getItem("shippingInfo")):{},

}
export const cartSlice=createSlice({
    initialState,
    name:"cartSlice",
    reducers:{
        setCartItem:(state,actions) =>{
            const item=actions.payload;
            const isItemExist= state.cartItem.find((i)=>i.product === item.product);

            if(isItemExist)
            {
                state.cartItem = state.cartItem.map((i) =>
  i.product === isItemExist.product ? item : i
);
                   
            }else
            {
                state.cartItem = [...state.cartItem, item];
            }
            localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
        },
        removeCartItem:(state,actions)=>{
          state.cartItem=state.cartItem?.filter(
              (i)=>i.product !==actions.payload
          );
          localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
        },
        
     saveShippingInfo:(state,actions)=>{
      state.ShippingInfo=actions.payload;
      localStorage.setItem("shippingInfo", JSON.stringify(state.ShippingInfo));
        },
        clearCart: (state) => {
            state.cartItem = [];
            localStorage.removeItem("cartItem");
          },
          
    }
   
})
export default cartSlice.reducer;
export const{setCartItem,removeCartItem,saveShippingInfo,clearCart}=cartSlice.actions;