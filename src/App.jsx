import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Collections from './components/Collections';
import Manifesto from './components/Manifesto';
import Process from './components/Process';
import Lookbook from './components/Lookbook';
import Testimonial from './components/Testimonial';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
      <Marquee />
      <Collections />
      <Manifesto />
      <Process />
      <Lookbook />
      <Testimonial />
      <CtaSection />
      <Footer />
    </>
  );
}

export default App;
