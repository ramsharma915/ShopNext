import { useState, createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setuser] = useState(() => {
        const storedUser = localStorage.getItem("userInfo");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    function login(userdata) {
        setuser(userdata);
        localStorage.setItem("userInfo", JSON.stringify(userdata));
    }

    function logout() {
        setuser(null);
        localStorage.removeItem("userInfo");
        localStorage.removeItem("cartItems");
        window.location.replace("/login");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
