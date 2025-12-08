export interface User {
    id: number;
    name: string;
    email: string;
}

export interface AuthState {
    user: User | null;
    isLoggedIn: boolean;
    isLoading: boolean;
    isSuccess: boolean;
}

export type AuthAction = "loginStart" | "loginSuccess" | "loginFailure" | "logout";

export interface LoginData {
    email: string;
    password: string;
}