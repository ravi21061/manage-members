import React, { createContext, useReducer } from "react";
import type { User, AuthContextType } from "./types";
import { initialState, authReducer } from "../../reducers/authReducer";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({children}: {children: React.ReactNode;}) {

  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (credentials: { email: string }) => {
    dispatch({ type: "LOGIN_START" });

    try {
      // Fake API Response
      const user: User = {
        id: 1,
        name: "Rahul",
        email: credentials.email,
      };

      dispatch({ type: "LOGIN_SUCCESS", payload: user });
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE", payload: "Login failed" });
    }
  };

  const logout = () => dispatch({ type: "LOGOUT" });

  return (
    <>
        <AuthContext.Provider value={{state, login, logout}}>
            {children}
        </AuthContext.Provider>
    </>
  );
}
