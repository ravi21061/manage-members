import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type AuthState, type User } from "./types";

const initialState: AuthState = {
    user: null,
    isLoggedIn: false,
    isLoading: false,
    isSuccess: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,
    reducers: {
        loginStart: (state) => {
            return {
                ...state,
                isLoading: true,
            }
        },
        loginSuccess: (state, action: PayloadAction<User>) => {
            return {
                ...state,
                isLoading: false,
                isSuccess: true,
                isLoggedIn: true,
                user: action.payload
            }
        },
        loginFailure: (state) => {
            return {
                ...state,
                isLoading: false,
            }
        },
        logoutSuccess: () => {
            return initialState
        }
    }
});

export const { loginStart, loginSuccess, loginFailure, logoutSuccess } = authSlice.actions;

export default authSlice.reducer;