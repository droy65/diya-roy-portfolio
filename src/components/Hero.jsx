import React from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiMail, HiCode } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/profile.jpg';

const Hero = () => {
  const scrollToSection = (section) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Function to handle resume download
  const handleDownloadResume = () => {
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Path to resume in public folder
    link.download = 'Diya_Roy_Resume.pdf'; // Name for downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-accent rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              transition: {
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                ease: "linear"
              }
            }}
          />
        ))}
      </div>

      {/* Abstract tech shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-blue-accent/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -left-1/2 w-96 h-96 bg-blue-accent/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
              Diya Roy
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-accent mb-4 font-medium">
              BTech Computer Science Student | Aspiring Data Scientist
            </h2>
            <p className="text-xl text-gray-400 mb-6">
              Passionate about Data Science, Machine Learning, and building data-driven solutions.
            </p>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Currently pursuing BTech in Computer Science, exploring data-driven insights 
              and machine learning solutions to solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 bg-blue-accent text-white font-semibold rounded-lg 
                         hover:bg-blue-dark transition-all duration-300 
                         shadow-lg hover:shadow-blue-accent/25 
                         transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <HiCode className="text-white text-lg" /> 
                View Projects
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 bg-transparent border-2 border-blue-accent text-blue-accent 
                         font-semibold rounded-lg hover:bg-blue-accent/10 
                         transition-all duration-300 transform hover:-translate-y-0.5 
                         flex items-center gap-2"
              >
                <HiMail className="text-blue-accent text-lg" /> 
                Contact Me
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadResume}
                className="px-6 py-3 bg-transparent border-2 border-blue-accent text-blue-accent 
                         font-semibold rounded-lg hover:bg-blue-accent/10 
                         transition-all duration-300 transform hover:-translate-y-0.5 
                         flex items-center gap-2"
              >
                <HiDownload className="text-blue-accent text-lg" /> 
                Download Resume
              </motion.button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3 }}
                href="https://github.com/droy65"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-accent transition-colors duration-200"
              >
                <FaGithub size={24} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://www.linkedin.com/in/diya32"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-accent transition-colors duration-200"
              >
                <FaLinkedin size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Right column - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-72 h-72 mx-auto">
              {/* Profile image with gradient border */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-accent to-blue-light p-1 animate-float">
                <div className="w-full h-full rounded-full overflow-hidden bg-dark">
                  <img 
                    src={profileImage} 
                    alt="Diya Roy" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Decorative rings */}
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
              
              {/* Small badge - Optional */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute -bottom-2 -right-2 bg-blue-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
              >
                Available for Internships
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollToSection('about')}
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-blue-accent rounded-full mt-2"
          />
        </div>
      </motion.div>

      {/* Floating elements - Decorative */}
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 left-10 opacity-20 hidden lg:block"
      >
        <div className="text-6xl">📊</div>
      </motion.div>
      
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-10 opacity-20 hidden lg:block"
      >
        <div className="text-6xl">🤖</div>
      </motion.div>
    </div>
  );
};

export default Hero;