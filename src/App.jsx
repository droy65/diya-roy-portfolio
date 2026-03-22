import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates'; // Add this import
import Contact from './components/Contact';
import Navbar from './components/Navbar';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-dark text-white min-h-screen">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <section id="home"><Hero /></section>
        <section id="about" className="py-20 px-4"><About /></section>
        <section id="skills" className="py-20 px-4 bg-dark-lighter/30"><Skills /></section>
        <section id="services" className="py-20 px-4"><Services /></section>
        <section id="projects" className="py-20 px-4 bg-dark-lighter/30"><Projects /></section>
        <section id="experience" className="py-20 px-4"><Experience /></section>
        
        {/* Add Certificates Section */}
        <section id="certificates" className="py-20 px-4 bg-dark-lighter/30">
          <Certificates />
        </section>
        
        <section id="contact" className="py-20 px-4 bg-dark-lighter/30"><Contact /></section>
      </main>
    </div>
  );
}

export default App;