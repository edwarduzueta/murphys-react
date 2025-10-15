"use client";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

export default function Hero() {
  return (
    <Container fluid as="section" className="hero">
      <Container className="hero-content">
        <h2>Welcome to Murphy’s — A Honolulu classic since 1891</h2>
        <p>Irish hospitality in the heart of downtown. Good food, good friends, good times.</p>
        <Button size="lg" href="#menu" variant="light" aria-label="View our menu">
          View Menu
        </Button>
      </Container>
    </Container>
  );
}
