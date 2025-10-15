"use client";
import Image from "react-bootstrap/Image";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

export default function TopMenu() {
  return (
    <Navbar expand="lg" className="bg-murphys" data-bs-theme="dark" sticky="top">
      <Container>
        <Navbar.Brand href="#home" aria-label="Murphy’s home">
          <Image src="/murphys-logo.png" alt="Murphy’s logo" height={48} className="brand-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="murphys-nav" />
        <Navbar.Collapse id="murphys-nav">
          <Nav className="ms-auto" role="navigation" aria-label="Main menu">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#menu">Menu</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
