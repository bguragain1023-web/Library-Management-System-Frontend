import { Navigate } from "react-router-dom";

export const AuthRoute = ({ children }) => {
  //.   user data here
  const isAuth = false;
  return isAuth ? children : <Navigate to="/login" />;
};
