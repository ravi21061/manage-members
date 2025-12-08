import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./auth/authReducer";
import memberSlice from "./member/reducer";


export const store = configureStore({
    reducer : {
        auth: authSlice,
        member: memberSlice
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;