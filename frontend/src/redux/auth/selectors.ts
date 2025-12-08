import type { RootState } from "./../store";
import { createSelector } from "reselect";
import type { AuthState } from "./types";
import { loadAuthFromLocalStorage } from "./persist";

const selectAuth = (state: RootState) => state.auth;

const selectMergedAuth = createSelector([selectAuth], (auth: AuthState) => {
    const local = loadAuthFromLocalStorage();
    return local ?? auth;
});

export const auth = createSelector([selectMergedAuth], (auth) => auth);

export const isLoggedIn = createSelector([selectMergedAuth], (auth) => auth.isLoggedIn);