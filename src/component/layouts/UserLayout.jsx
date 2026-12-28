import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Sidebar } from "./Sidebar";
import logo from "../../assets/logo.png";
import { AuthRoute } from "../auth/AuthRoute";

const UserLayout = () => {
  return (
    <AuthRoute>
      {/* navbar */}

      <Container fluid>
        <Row>
          <Col md={3} xl={2} className="leftColumn text-white ">
            <div>
              <img src={logo} width="150px" alt="LMS" />
            </div>
            <div className="p-3">
              <div>Brazesh Guragain</div>
              <hr />
              <Sidebar />
            </div>
          </Col>
          <Col className="rightColumn">
            {" "}
            <main className="main">
              <Outlet />
            </main>
          </Col>
        </Row>
      </Container>
      {/* main body */}

      <Footer />
    </AuthRoute>
  );
};

export default UserLayout;
