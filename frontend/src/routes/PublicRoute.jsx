import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user?.role === "admin") {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return <Outlet/>;
};

export default PublicRoute;
