import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiMail, HiUser, HiChat, HiPaperAirplane, HiLocationMarker, HiPhone 
} from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1500);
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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="grid lg:grid-cols-3 gap-8 mt-8">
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
              <div className="w-12 h-12 bg-gradient-to-br from-blue-accent/20 to-blue-light/20 rounded-xl flex items-center justify-center text-blue-accent group-hover:bg-blue-accent group-hover:text-white transition-all duration-300">
                {info.icon}
              </div>
              <div>
                <p className="text-sm text-gray-400">{info.label}</p>
                <p className="text-white font-medium group-hover:text-blue-accent transition-colors">{info.value}</p>
              </div>
            </motion.a>
          ))}
          
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://github.com/droy65"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-blue-accent/20 to-blue-light/20 rounded-xl flex items-center justify-center text-blue-accent hover:bg-blue-accent hover:text-white transition-all duration-300"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://www.linkedin.com/in/diya32"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-blue-accent/20 to-blue-light/20 rounded-xl flex items-center justify-center text-blue-accent hover:bg-blue-accent hover:text-white transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </div>
          </div>
        </motion.div>
        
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
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <HiPaperAirplane />
                  Send Message
                </>
              )}
            </motion.button>
            
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-sm text-center"
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;