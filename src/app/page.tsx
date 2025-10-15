import Container from "react-bootstrap/Container";
import TopMenu from "@/components/TopMenu";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="main">
      <Container>
        <h1 className="sr-only">Murphy’s Bar and Grill</h1>
      </Container>
      <TopMenu />
      <Hero />
      <Footer />
    </main>
  );
}
