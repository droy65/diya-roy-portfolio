import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiMail, HiCode } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaArrowDown, FaStar } from 'react-icons/fa';
import profileImage from '../assets/profile.jpg';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const fullText = "BTech Computer Science Student | Aspiring Data Scientist";

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 50);
    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (section) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Diya_Roy_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark opacity-50" />
      
      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-accent/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Interactive cursor glow */}
      <div 
        className="absolute w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)`,
          left: mousePosition.x - 200,
          top: mousePosition.y - 200,
        }}
      />

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 opacity-20 hidden lg:block text-6xl"
      >
        ✨
      </motion.div>
      
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 right-10 opacity-20 hidden lg:block text-6xl"
      >
        🚀
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-accent/10 border border-blue-accent/30 mb-6"
            >
              <FaStar className="text-blue-accent text-sm" />
              <span className="text-blue-accent text-sm font-medium">Welcome to my portfolio</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              <span className="gradient-text">Diya Roy</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-blue-accent mb-4 font-medium min-h-[4rem]">
              {typedText}
              <span className="animate-pulse">|</span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-6">
              Passionate about Data Science, Machine Learning, and building data-driven solutions.
            </p>
            
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Currently pursuing BTech in Computer Science, exploring data-driven insights 
              and machine learning solutions to solve real-world problems.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="btn-primary flex items-center gap-2"
              >
                <HiCode className="text-white text-lg" /> 
                View Projects
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-secondary flex items-center gap-2"
              >
                <HiMail className="text-blue-accent text-lg" /> 
                Contact Me
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadResume}
                className="btn-secondary flex items-center gap-2"
              >
                <HiDownload className="text-blue-accent text-lg" /> 
                Download Resume
              </motion.button>
            </div>

            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://github.com/droy65"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-card/50 flex items-center justify-center text-gray-400 hover:text-blue-accent hover:bg-dark-card transition-all duration-300"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://www.linkedin.com/in/diya32"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-card/50 flex items-center justify-center text-gray-400 hover:text-blue-accent hover:bg-dark-card transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Right column - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-72 h-72 mx-auto">
              {/* Animated rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-accent via-purple-500 to-blue-accent opacity-50 blur-xl"
              />
              
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-accent to-blue-light p-1 animate-float">
                <div className="w-full h-full rounded-full overflow-hidden bg-dark">
                  <img 
                    src={profileImage} 
                    alt="Diya Roy" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-blue-accent/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 border-2 border-blue-accent/10 rounded-full"
              />
              
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.5, type: "spring" }}
                className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-accent to-blue-light text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse-glow"
              >
                Available for Internships
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        onClick={() => scrollToSection('about')}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 text-sm">Scroll Down</span>
          <FaArrowDown className="text-blue-accent animate-bounce" />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;