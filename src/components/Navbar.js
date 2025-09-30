import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function AppNavbar({ onNuevaFactura }) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#">CustomsCity Accounting Department</Navbar.Brand>
        <Nav>
          <Nav.Link onClick={onNuevaFactura} style={{ cursor: "pointer" }}>➕ Nueva Factura</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}




