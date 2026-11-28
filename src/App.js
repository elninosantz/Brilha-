import React, { useRef, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const titleRef = useRef(null);
  const [showNavLogo, setShowNavLogo] = useState(false);

  useEffect(() => {
    if (!titleRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowNavLogo(!entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar showLogo={showNavLogo} />
      <Hero titleRef={titleRef} />
      <About />
      <HowItWorks />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}
