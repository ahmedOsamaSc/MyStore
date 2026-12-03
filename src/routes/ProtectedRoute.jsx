
import Cookies from "js-cookie";
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const accessToken = Cookies.get("accessToken");

  if (!accessToken) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
