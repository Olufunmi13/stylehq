import { Routes, Route } from 'react-router-dom';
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
import Consultation from './components/Consultation';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Marquee />
            <Collections />
            <Manifesto />
            <Process />
            <Lookbook />
            <Testimonial />
            <CtaSection />
          </>
        } />
        <Route path="/book" element={<Consultation />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
