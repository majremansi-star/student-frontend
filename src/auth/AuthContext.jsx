import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

const API = axios.create({
    baseURL: "http://localhost:8085",
    withCredentials: true
});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(!!document.cookie.includes("token"));

    const login = async (email, password) => {
        try {
            const res = await API.post("/auth/login", { email, password });
            if (res.data.token) {
                setUser(true);
                return true;
            }
            return false;
        } catch {
            return false;
        }
    };

    const registerUser = async (name, email, password) => {
        try {
            await API.post("/auth/register", { name, email, password });
            return true;
        } catch {
            return false;
        }
    };

    const logout = () => {
        document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        setUser(false);
    };

    return (
        <AuthContext.Provider value={{ user, login, registerUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
