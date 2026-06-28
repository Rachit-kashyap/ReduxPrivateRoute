import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AuthMiddleware({ children }) {
  const auth = useSelector((state) => state.auth);
console.log(auth);

  return auth.isLogin ? children : <Navigate to="/login" replace />;
}

export default AuthMiddleware;