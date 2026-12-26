import Header from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";

export const DefualtLayout = () => {
  return (
    <div>
      {/* navbar */}
      <Header />
      {/* main body */}
      <main className="main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
