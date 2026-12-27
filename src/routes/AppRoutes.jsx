import { Route, Routes } from "react-router-dom";
import {
  HomePage,
  DashboardPage,
  SignUpPage,
  SignInPage,
  ForgetPassword,
  BookLandingPage,
  Books,
  UserPage,
  NewBookPage,
  EditBook,
  Profile,
  ReviewsPage,
  Borrowpage,
} from "../pages";
import { DefualtLayout } from "../component/layouts/DefualtLayout";
import UserLayout from "../component/layouts/UserLayout";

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
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="books" element={<Books />} />
          <Route path="all" element={<UserPage />} />
          <Route path="new-book" element={<NewBookPage />} />
          <Route path="edit-book" element={<EditBook />} />
          <Route path="booklanding" element={<BookLandingPage />} />
          <Route path="profile" element={<Profile />} />
          <Route path="review" element={<ReviewsPage />} />
          <Route path="borrow" element={<Borrowpage />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
