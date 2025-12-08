import {
  loginFailure,
  loginStart,
  loginSuccess,
  logoutSuccess,
} from "./authReducer";
import axios from "axios";
import type { ApiResponse } from "../../requests/types";
import type { AuthState, LoginData } from "./types";
import type { AppDispatch } from "../store";
import successHandler from "../../requests/successHandler";
import errorHandler from "../../requests/errorHandler";

export function login(loginData: LoginData) {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(loginStart());

      const response = await axios.post<ApiResponse>("/auth/login", loginData, {
        withCredentials: true,
      });
      console.log("response >>> ", response);
      const data: ApiResponse = successHandler(response.data, {
        notifyOnSuccess: true,
      });
      console.log("data >>> ", data);
      if (data.success === true) {
        const auth_state: AuthState = {
          user: data.data,
          isLoggedIn: true,
          isLoading: false,
          isSuccess: true,
        };
        window.localStorage.setItem("auth", JSON.stringify(auth_state));
        window.localStorage.removeItem("isLogout");
        dispatch(loginSuccess(data.data));
      } else {
        dispatch(loginFailure());
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        errorHandler(error); // OK
      } else {
        console.error("Unknown error:", error);
      }
      dispatch(loginFailure());
    }
  };
}

export function logout() {
  return async (dispatch: AppDispatch) => {
    window.localStorage.removeItem("auth");
    window.localStorage.removeItem("settings");
    dispatch(logoutSuccess());
  };
}
