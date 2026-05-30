import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Projects from "./sections/Projects";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Timeline from "./sections/Timeline";
import Contact from "./sections/Contact";
function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Timeline/>
<Projects />
<Contact/>
<Footer />
    </>
  );
}

export default App;