import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiMail, HiUser, HiChat, HiPaperAirplane 
} from 'react-icons/hi';  // Removed HiPhone, HiLocationMarker if not used
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <HiMail className="text-2xl" />,
      label: "Email",
      value: "droy68629@gmail.com",
      link: "mailto:droy68629@gmail.com"
    },
    {
      icon: <FaLinkedin className="text-2xl" />,
      label: "LinkedIn",
      value: "linkedin.com/in/diya32",
      link: "https://www.linkedin.com/in/diya32"
    },
    {
      icon: <FaGithub className="text-2xl" />,
      label: "GitHub",
      value: "github.com/droy65",
      link: "https://github.com/droy65"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="max-w-7xl mx-auto"
    >
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 5 }}
              className="card flex items-center gap-4 hover:border-blue-accent cursor-pointer group"
            >
              <div className="w-12 h-12 bg-blue-accent/10 rounded-lg flex items-center justify-center text-blue-accent group-hover:bg-blue-accent group-hover:text-white transition-all duration-300">
                {info.icon}
              </div>
              <div>
                <p className="text-sm text-gray-400">{info.label}</p>
                <p className="text-white font-medium">{info.value}</p>
              </div>
            </motion.a>
          ))}
          
          {/* Social Links */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3 }}
                href="https://github.com/droy65"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-accent/10 rounded-lg flex items-center justify-center text-blue-accent hover:bg-blue-accent hover:text-white transition-all duration-300"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://www.linkedin.com/in/diya32"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-accent/10 rounded-lg flex items-center justify-center text-blue-accent hover:bg-blue-accent hover:text-white transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </div>
          </div>
        </motion.div>
        
        {/* Contact Form */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Your Name</label>
                <div className="relative">
                  <HiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-accent transition-colors duration-200"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Your Email</label>
                <div className="relative">
                  <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-accent transition-colors duration-200"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-gray-300 mb-2 text-sm">Your Message</label>
              <div className="relative">
                <HiChat className="absolute left-3 top-3 text-gray-400" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-dark border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-accent transition-colors duration-200 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
            </div>
            
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <HiPaperAirplane />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;