import { useEffect } from "react";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Gentle fade-in for elements marked .reveal as they scroll into view.
const useReveal = () => {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
