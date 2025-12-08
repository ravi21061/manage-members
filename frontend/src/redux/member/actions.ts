import axios from "axios";
import type { AppDispatch } from "../store";
import { add, deleteMember, getAll, requestLoading, requestSuccess, update } from "./reducer";
import type { ApiResponse } from "../../requests/types";
import successHandler from "../../requests/successHandler";
import type { Member } from "./types";
import errorHandler from "../../requests/errorHandler";

export const getMembers = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestLoading());

    const response = await axios.get<ApiResponse>("/members", {
      withCredentials: true,
    });
    const data: ApiResponse = successHandler(response.data);
    if (data.success === true) {
      dispatch(getAll(data.data));
    }
    dispatch(requestSuccess());
  } catch (error) {
    dispatch(requestSuccess());
  }
};

export const getMemberById = (id: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestLoading());

    const response = await axios.get(`/members/${id}`, {
      withCredentials: true,
    });
    const data: ApiResponse = successHandler(response.data);
    if (data.success === true) {
      // dispatch(getCurrent(data.data));
    }
    dispatch(requestSuccess());
  } catch (error) {
    dispatch(requestSuccess());
  }
};

export const addMember = (payload: Member) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestLoading());

    const response = await axios.post<ApiResponse>("/members", payload, {
      withCredentials: true,
    });
    const data: ApiResponse = successHandler(response.data, {
      notifyOnSuccess: true,
      notifyOnFailed: true,
    });
    if (data.success === true) {
      dispatch(add(data.data));
      setTimeout(() => {
        window.location.href = "/member";
      }, 1000);
    }
    dispatch(requestSuccess());
  } catch (error) {
    dispatch(requestSuccess());
  }
};

export const updateMember = (payload: Member) => async (dispatch: AppDispatch) => {
    try {
      dispatch(requestLoading());

      const response = await axios.put<ApiResponse>(
        `/members/${payload.id}`,
        payload,
        {
          withCredentials: true,
        }
      );

      const data: ApiResponse = successHandler(response.data, {
        notifyOnSuccess: true,
      });
      if (data.success === true) {
        dispatch(update(data.data));
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        errorHandler(error); // OK
      } else {
        console.error("Unknown error:", error);
      }
    } finally {
      dispatch(requestSuccess());
    }
};

export const deleteMembr = (payload: number) => async (dispatch: AppDispatch) => {
    try {
        dispatch(requestLoading());

        const response = await axios.delete<ApiResponse>(`/members/${payload}`, { withCredentials: true });
        const data : ApiResponse = successHandler(response.data, {notifyOnSuccess: true});

        if (data.success === true) {
            dispatch(deleteMember(payload));
        }
    } catch (error) {
        if (axios.isAxiosError(error)) {
            errorHandler(error);
        } else {
            console.error("Unknow error:", error);
        }
    } finally {
        dispatch(requestSuccess());
    }
}
