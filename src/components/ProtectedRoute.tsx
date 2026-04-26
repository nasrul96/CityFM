import { Navigate } from "react-router-dom";
import { ReactElement } from "react";

const ProtectedRoute = ({ children }: { children: ReactElement }) => {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;