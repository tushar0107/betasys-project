import { createSlice } from "@reduxjs/toolkit";

let beforeState = {
    profile: null,
    isLoggedIn: false,
    token: ''
}

const userData = localStorage.getItem('userData');
if(userData){
    let data = JSON.parse(userData);
    beforeState = data;
}else{
    localStorage.setItem('userData',JSON.stringify({}));
}

const UserSlice = createSlice({
    initialState: {...beforeState},
    name: 'user',
    reducers: {
        login: (state,action)=>{
            state.isLoggedIn = true;
            state.token = action.payload.token;
            localStorage.setItem('userData',JSON.stringify({...state}));
        },
        logout: (state)=>{
            state.isLoggedIn = false;
            state.token = '';
            state.profile = null
            localStorage.setItem('userData',JSON.stringify({}));
        },
        updateUserData: (state,action)=>{
            state.profile = action.payload;
            localStorage.setItem('userData',JSON.stringify({...state}));
        },
    }
});

export const {login,logout,updateUserData} = UserSlice.actions;
export default UserSlice.reducer;