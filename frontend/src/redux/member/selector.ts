import { createSelector } from "reselect";
import type { RootState } from "../store";

export const selectMember = (state: RootState) => state.member;

export const memberState = createSelector([selectMember], (selectMember) => selectMember);

export const memberList = createSelector([selectMember], (selectMember) => selectMember.list);

export const selectMemberById = (id: number) => (state: RootState) => state.member.list.find(m => m.id === id);
