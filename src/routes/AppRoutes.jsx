import { Route, Routes } from "react-router-dom";
import {
  HomePage,
  DashboardPage,
  SignUpPage,
  SignInPage,
  ForgetPassword,
} from "../pages";
import { DefualtLayout } from "../component/layouts/DefualtLayout";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        {/* public pages */}

        <Route path="/" element={<DefualtLayout />}>
          <Route index element={<HomePage />} />
          <Route path="signup" element={<SignUpPage />} />
          <Route path="login" element={<SignInPage />} />
          <Route path="forgot-password" element={<ForgetPassword />} />
        </Route>

        {/* private Pages */}
        <Route path="/user" element={<DashboardPage />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
