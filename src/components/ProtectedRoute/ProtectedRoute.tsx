import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../../store/store";
import type { JSX } from "react";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const loggedIn = useSelector((state: RootState) => state.auth.loggedIn);

  if (!loggedIn) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
