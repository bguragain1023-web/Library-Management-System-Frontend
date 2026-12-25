import Header from "./Header";
import { Footer } from "./Footer";

export const DefualtLayout = ({ children }) => {
  return (
    <div>
      {/* navbar */}
      <Header />
      {/* main body */}
      <main className="main">{children}</main>

      <Footer />
    </div>
  );
};
