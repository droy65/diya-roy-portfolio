import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaMicrochip, FaChartLine, FaBrain, FaChartBar, FaFilm, FaShoppingCart } from 'react-icons/fa';
import { SiPython, SiCplusplus, SiPowerbi } from 'react-icons/si';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: "Intelligent CPU Scheduler Simulator",
      description: "A comprehensive CPU scheduling algorithm simulator implementing FCFS, SJF, Round Robin, Priority, and MLFQ algorithms with real-time visualization of process execution, waiting time, turnaround time calculations, and performance metrics analysis.",
      technologies: ["C++", "Data Structures", "Algorithms", "CPU Scheduling"],
      icons: [<SiCplusplus />, <FaMicrochip />],
      github: "https://github.com/droy65/Intelligent-cpu-scheduler-simulator",
      color: "from-purple-500 to-pink-500",
      features: ["FCFS", "SJF", "Round Robin", "Priority", "MLFQ", "Real-time Visualization"]
    },
    {
      title: "Movie Recommendation System",
      description: "A content-based movie recommendation system built using C++ and Data Structures & Algorithms. Implements collaborative filtering and similarity metrics to suggest movies based on user preferences, genre similarity, and viewing history. Features include user ratings, movie database management, and personalized recommendations.",
      technologies: ["C++", "Data Structures", "Algorithms", "File Handling"],
      icons: [<SiCplusplus />, <FaFilm />],
      github: "https://github.com/droy65/Movie-Recommendation-System",
      color: "from-red-500 to-orange-500",
      features: ["Content-Based Filtering", "Collaborative Filtering", "Similarity Metrics", "User Ratings", "Personalized Recommendations"]
    },
    {
      title: "Exploratory Data Analysis on Retail Sales Tax",
      description: "Comprehensive exploratory data analysis on retail sales tax data using Python and data visualization libraries. Performs data cleaning, statistical analysis, trend identification, and creates insightful visualizations to understand sales patterns, tax distributions, and business performance metrics.",
      technologies: ["Python", "Pandas", "Seaborn", "Matplotlib", "NumPy"],
      icons: [<SiPython />, <FaShoppingCart />],
      github: "https://github.com/droy65/Retail-Sales-EDA",
      color: "from-green-500 to-emerald-500",
      features: ["Data Cleaning", "Statistical Analysis", "Trend Visualization", "Sales Patterns", "Tax Distribution Analysis"]
    },
    {
      title: "Temperature Pattern Analysis and Classification System",
      description: "A system designed to analyze temperature patterns and classify them using machine learning techniques to identify meaningful patterns in climate data, with predictive modeling and trend analysis capabilities.",
      technologies: ["Python", "Machine Learning", "Data Analysis", "Scikit-learn"],
      icons: [<SiPython />, <FaChartLine />],
      github: "https://github.com/droy65/Predictive-Analytics",
      color: "from-blue-500 to-cyan-500",
      features: ["Pattern Recognition", "Classification", "Climate Analysis", "Predictive Modeling"]
    },
    {
      title: "Quiz Application",
      description: "An interactive quiz application designed to test knowledge with dynamic questions, scoring functionality, user performance tracking, and real-time feedback system with multiple difficulty levels.",
      technologies: ["C++", "Java", "Data Structures", "OOP"],
      icons: [<SiCplusplus />, <FaBrain />],
      github: "https://github.com/droy65/Java-Quiz-Application",
      color: "from-yellow-500 to-orange-500",
      features: ["Dynamic Questions", "Score Tracking", "Multiple Difficulty", "Real-time Feedback"]
    },
    {
      title: "Social Media Engagement Analysis Dashboard",
      description: "A comprehensive dashboard created to analyze and visualize engagement metrics from social media data, helping understand trends, audience behavior, and content performance with interactive visualizations.",
      technologies: ["Power BI", "Excel", "Data Visualization", "Analytics"],
      icons: [<SiPowerbi />, <FaChartBar />],
      github: "https://github.com/droy65/socialMedia-Engagement-Analysis-Dashboard",
      color: "from-orange-500 to-red-500",
      features: ["Engagement Metrics", "Trend Analysis", "Audience Insights", "Interactive Dashboards"]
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
    hidden: { opacity: 0, y: 30 },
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
      <h2 className="section-title">Featured Projects</h2>
      
      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="group"
          >
            <div className="card h-full relative overflow-hidden flex flex-col transition-all duration-500 hover:shadow-2xl hover:shadow-blue-accent/20">
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Icon Section */}
              <div className="flex items-center gap-3 mb-4">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} p-0.5`}
                >
                  <div className="w-full h-full rounded-xl bg-dark flex items-center justify-center text-white">
                    {project.icons[0]}
                  </div>
                </motion.div>
                <div className="text-blue-accent text-3xl">
                  {project.icons[1]}
                </div>
              </div>
              
              <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-blue-accent transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed flex-1">
                  {project.description}
                </p>
                
                {/* Features/Skills Tags */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-accent/10 text-blue-accent rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                    {project.features.length > 3 && (
                      <span className="px-3 py-1 bg-blue-accent/10 text-blue-accent rounded-full text-xs font-medium">
                        +{project.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Technologies */}
                <div className="mb-4">
                  <p className="text-gray-500 text-xs mb-2">Technologies Used:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-dark-card border border-gray-700 text-gray-300 rounded-md text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* GitHub Button */}
                <div className="flex pt-4 border-t border-gray-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-accent transition-all duration-300 group/link w-full justify-center py-2 rounded-lg bg-dark-card/50 hover:bg-dark-card transition-colors"
                  >
                    <FaGithub className="group-hover/link:scale-110 transition-transform" />
                    <span className="text-sm font-medium">View on GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="text-center p-4 rounded-xl bg-dark-card/20 backdrop-blur-sm border border-gray-800 hover:border-blue-accent/30 transition-all duration-300">
          <div className="text-3xl font-bold text-blue-accent mb-2">{projects.length}</div>
          <div className="text-gray-400 text-sm">Total Projects</div>
        </div>
        <div className="text-center p-4 rounded-xl bg-dark-card/20 backdrop-blur-sm border border-gray-800 hover:border-blue-accent/30 transition-all duration-300">
          <div className="text-3xl font-bold text-blue-accent mb-2">6+</div>
          <div className="text-gray-400 text-sm">Technologies Used</div>
        </div>
        <div className="text-center p-4 rounded-xl bg-dark-card/20 backdrop-blur-sm border border-gray-800 hover:border-blue-accent/30 transition-all duration-300">
          <div className="text-3xl font-bold text-blue-accent mb-2">100%</div>
          <div className="text-gray-400 text-sm">Project Completion</div>
        </div>
        <div className="text-center p-4 rounded-xl bg-dark-card/20 backdrop-blur-sm border border-gray-800 hover:border-blue-accent/30 transition-all duration-300">
          <div className="text-3xl font-bold text-blue-accent mb-2">GitHub</div>
          <div className="text-gray-400 text-sm">Open Source</div>
        </div>
      </motion.div>

      {/* View All Projects Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="text-center mt-8"
      >
        <a
          href="https://github.com/droy65"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-accent/10 to-blue-light/10 rounded-full text-blue-accent hover:from-blue-accent/20 hover:to-blue-light/20 transition-all duration-300 group"
        >
          <span>View all projects on GitHub</span>
          <FaGithub className="group-hover:scale-110 transition-transform" />
        </a>
      </motion.div>
    </motion.div>
  );
};

export default Projects;