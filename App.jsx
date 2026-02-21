 import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import OurServices from "./components/OurServices";
import Platforms from "./components/Platforms";
import WorkingProcess from "./components/WorkingProcess";
import FAQ from "./components/FAQ/FAQ";
import Consultation from "./components/Consultation/Consultation";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <OurServices />
      <Platforms />
      <WorkingProcess />
      <FAQ />
      <Consultation />
      <Contact />
      <Footer />
    </>
  );
}

export default App;