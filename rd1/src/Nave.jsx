import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
export default function Nave() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Recurring Deposits</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <Link to="/" style={{ margin: "10px" }}>
              Home
            </Link>
            <Link to="/CustomerD" style={{ margin: "10px" }}>
              Customer Details
            </Link>
            <Link to="/TransitionD" style={{ margin: "10px" }}>
              Transition Details
            </Link>

            <Link to="/Deposit_Amount" style={{ margin: "10px" }}>
              Deposit Amount
            </Link>
            <Link to="/SpecificCheck" style={{ margin: "10px" }}>
              Specific Check
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
