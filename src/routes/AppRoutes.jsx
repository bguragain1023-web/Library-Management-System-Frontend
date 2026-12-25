import { Route, Routes } from "react-router-dom";
import { HomePage, DashboardPage } from "../pages";
import { DefualtLayout } from "../component/layouts/DefualtLayout";
const AppRoutes = () => {
  return (
    <>
      <Routes>
        {/* public pages */}
        <Route
          path="/"
          element={
            <DefualtLayout>
              <HomePage />
            </DefualtLayout>
          }
        />
        {/* private Pages */}
        <Route path="/user" element={<DashboardPage />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
