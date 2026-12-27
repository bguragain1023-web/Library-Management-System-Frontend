import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FaHome } from "react-icons/fa";
import { PiSignInBold } from "react-icons/pi";
import { PiUploadSimpleBold } from "react-icons/pi";

const Header = () => {
  return (
    <>
      <Navbar expand="sm" className="navbar" data-bs-theme="dark">
        <Container className="d-flex justify-content-between align-items-center">
          <Link to="/">
            <img src={logo} width="150px" alt="logo" />
          </Link>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <Link className="nav-link" to="/">
                <FaHome /> Home
              </Link>
              <Link className="nav-link" to="/login">
                <PiSignInBold /> Login
              </Link>
              <Link className="nav-link" to="/signup">
                <PiUploadSimpleBold /> Signup
              </Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
