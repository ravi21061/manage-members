import { createSlice } from "@reduxjs/toolkit";
import type { MemberState } from "./types";

const initialMember: MemberState = {
  list: [],
  isLoading: false,
  isSuccess: false,
};

const memberSlice = createSlice({
  name: "member",
  initialState: initialMember,
  reducers: {
    requestLoading: (state) => {
      return { ...state, isLoading: true };
    },
    requestSuccess: (state) => {
      return { ...state, isLoading: false };
    },
    add: (state, action) => {
      state.list?.push(action.payload);
    },

    update: (state, action) => {
      const index = state.list?.findIndex(m => m.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },

    delete: (state, action) => {
      state.list = state.list.filter(m => m.id !== action.payload);
    },

    getAll: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { requestLoading, requestSuccess, add, update, delete: deleteMember, getAll } = memberSlice.actions;
export default memberSlice.reducer;