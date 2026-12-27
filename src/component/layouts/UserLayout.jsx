import Header from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Sidebar } from "./Sidebar";

const UserLayout = () => {
  return (
    <div>
      {/* navbar */}
      <Header />

      <Container fluid>
        <Row>
          <Col md={3} xl={2} className="leftColumn text-white ">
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
    </div>
  );
};

export default UserLayout;
