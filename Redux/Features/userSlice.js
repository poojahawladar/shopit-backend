// slice is collection of reducer logic
import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";
const initialState ={
    user:null,
    isAuthicated:false,
    loading:true

}
export const userSlice=createSlice({
    initialState,
    name:"userSlice",
    reducers:{
        setUser(state,action)
        {
            state.user=action.payload;
        },
        setIsAuthicated(state,action)
        {
            state.isAuthicated=action.payload;
        },
        setLoading(state,action)
        {
            state.loading=action.payload;
        }
    }
   
})
export default userSlice.reducer;
export const{setUser,setIsAuthicated,setLoading}=userSlice.actions;