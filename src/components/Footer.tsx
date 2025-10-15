"use client";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";

export default function Footer() {
  return (
    <Container fluid as="footer" className="footer py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5 className="card-title">Hours</h5>
            <p className="mb-0">Mon–Thu: 11am – 10pm</p>
            <p className="mb-0">Fri–Sat: 11am – 12am</p>
            <p>Sun: Closed</p>
          </Col>
          <Col md={4}>
            <h5 className="card-title">Location</h5>
            <address className="mb-0">
              2 Merchant St<br />
              Honolulu, HI 96813
            </address>
            <p>(808) 123-4567</p>
          </Col>
          <Col md={4}>
            <h5 className="card-title">Links</h5>
            <Nav className="flex-column">
              <Nav.Link href="#menu">Menu</Nav.Link>
              <Nav.Link href="#events">Events</Nav.Link>
              <Nav.Link href="#careers">Careers</Nav.Link>
            </Nav>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
