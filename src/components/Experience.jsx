import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiCalendar, HiLocationMarker } from 'react-icons/hi';
import { FaChartLine, FaJava } from 'react-icons/fa';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      company: "Deloitte",
      role: "Data Analytics Job Simulation",
      period: "2024",
      location: "Virtual",
      description: "Completed a comprehensive data analytics job simulation where tasks involved analyzing datasets, interpreting business insights, and presenting findings through data visualization techniques.",
      skills: ["Data Analysis", "Business Insights", "Data Visualization", "Presentation"],
      icon: <FaChartLine className="text-2xl" />,
      color: "from-blue-400 to-blue-600",
      type: "experience"
    },
    {
      company: "Lovely Professional University",
      role: "Java Maestro: Hands-On Training on Developing GUI Applications",
      period: "2024",
      location: "LPU, Punjab",
      description: "I learned Java fundamentals, object-oriented programming concepts, and GUI development using AWT and Swing. Through this, I gained hands-on experience in event handling, layouts, and application design, and built a Quiz Application featuring MCQs, a timer, login system, and score display with a clean, structured, event-driven interface.",
      skills: ["Java", "AWT", "Swing", "GUI Development", "OOP", "Event Handling"],
      icon: <FaJava className="text-2xl" />,
      color: "from-orange-500 to-red-500",
      type: "training"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="section-title">Training & Experience</h2>
      
      <div className="relative mt-8">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-accent via-blue-accent/50 to-transparent" />
        
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative pl-20 mb-12 last:mb-0"
          >
            {/* Timeline dot with animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.5 + index * 0.2 }}
              className={`absolute left-4 top-0 w-8 h-8 rounded-full flex items-center justify-center z-10
                ${exp.type === 'training' ? 'bg-orange-500' : 'bg-blue-accent'}`}
            >
              <div className="w-3 h-3 bg-white rounded-full" />
            </motion.div>
            
            {/* Experience card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="card relative overflow-hidden group"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${exp.color}`} />
              
              <div className="pl-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`text-${exp.type === 'training' ? 'orange' : 'blue'}-500`}>
                      {exp.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                      <p className="text-blue-accent">{exp.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <HiCalendar />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiLocationMarker />
                      {exp.location}
                    </span>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {exp.description}
                </p>
                
                {/* Skills demonstrated */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-accent/10 text-blue-accent rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Hover effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.05 }}
                className={`absolute inset-0 bg-gradient-to-br ${exp.color}`}
              />
              
              {/* Type badge */}
              <div className={`absolute top-4 right-4 px-2 py-1 rounded-md text-xs font-medium
                ${exp.type === 'training' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'}`}>
                {exp.type === 'training' ? 'Training' : 'Experience'}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Experience;