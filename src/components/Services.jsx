import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaChartLine, FaChartPie, FaRobot, 
  FaCode, FaDatabase, FaBrain 
} from 'react-icons/fa';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Data Analysis",
      description: "Using Python and Excel to analyze datasets, identify trends, and extract actionable insights for informed decision-making.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <FaChartPie className="text-4xl" />,
      title: "Data Visualization",
      description: "Creating interactive dashboards and compelling visual reports using Power BI to communicate complex data effectively.",
      color: "from-blue-500 to-blue-700"
    },
    {
      icon: <FaRobot className="text-4xl" />,
      title: "Machine Learning Development",
      description: "Building and deploying machine learning models for prediction, classification, and pattern recognition tasks.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: <FaCode className="text-4xl" />,
      title: "Programming Solutions",
      description: "Developing efficient algorithmic solutions and applications using C++ and Java for various computational problems.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <FaDatabase className="text-4xl" />,
      title: "Data Cleaning & Processing",
      description: "Preparing and transforming raw data into clean, structured formats ready for analysis and modeling.",
      color: "from-blue-500 to-blue-700"
    },
    {
      icon: <FaBrain className="text-4xl" />,
      title: "ML Model Optimization",
      description: "Fine-tuning and optimizing machine learning models for improved performance and accuracy.",
      color: "from-blue-600 to-blue-800"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
      <h2 className="section-title">Services</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            className="card group relative overflow-hidden"
          >
            {/* Gradient overlay on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.1 }}
              className={`absolute inset-0 bg-gradient-to-br ${service.color}`}
            />
            
            <div className="relative z-10">
              <div className="text-blue-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
              
              {/* Decorative element */}
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-blue-accent/5 rounded-full blur-2xl group-hover:bg-blue-accent/20 transition-all duration-300" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Services;