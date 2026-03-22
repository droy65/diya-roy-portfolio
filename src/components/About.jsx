import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  // Academic background data
  const academicBackground = [
    {
      institution: "Lovely Professional University",
      location: "Punjab, India",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      cgpa: "8.00",
      period: "Since Aug'2023",
      icon: <FaGraduationCap className="text-2xl" />,
      description: "Pursuing BTech with focus on Data Science and Machine Learning"
    },
    {
      institution: "Kendriya Vidyalaya ONGC",
      location: "",
      degree: "Intermediate (12th)",
      percentage: "87%",
      period: "Apr'2022 – Mar'2023",
      icon: <FaSchool className="text-2xl" />,
      description: "Science Stream with Computer Science"
    },
    {
      institution: "Kendriya Vidyalaya ONGC",
      location: "",
      degree: "Matriculation (10th)",
      percentage: "89%",
      period: "Apr'2020 – Mar'2021",
      icon: <FaSchool className="text-2xl" />,
      description: "Completed with distinction"
    }
  ];

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="section-title">About Me</h2>
      
      {/* About Section */}
      <div className="mt-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left column - Personal Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-xl text-gray-300 leading-relaxed">
              I am a BTech Computer Science student at Lovely Professional University 
              with a strong interest in Data Science and Machine Learning. I enjoy 
              solving problems and building efficient, real-world solutions using 
              clean and scalable code.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed mt-4">
              With a solid foundation in data structures, algorithms, and programming, 
              I am continuously working to enhance my skills and explore new technologies. 
              I am passionate about learning, growing, and creating impactful, 
              data-driven applications.
            </p>
          </motion.div>

          {/* Right column - Academic Highlights */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="p-6 rounded-lg bg-gradient-to-r from-blue-accent/5 to-transparent border border-blue-accent/20">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <HiAcademicCap className="text-blue-accent" />
                Academic Highlights
              </h3>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-start gap-2">
                  <span className="text-blue-accent">•</span>
                  <span>Consistent academic performance with focus on Computer Science</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-accent">•</span>
                  <span>Strong foundation in programming and data structures</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-accent">•</span>
                  <span>Active participant in coding competitions and hackathons</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-accent">•</span>
                  <span>Specialized coursework in Data Science and Machine Learning</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Academic Background Section - Below About */}
      <div className="mt-16">
        <h3 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-2">
          <HiAcademicCap className="text-blue-accent" />
          Academic Background
        </h3>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-accent via-blue-accent/50 to-transparent" />
          
          <div className="space-y-8">
            {academicBackground.map((edu, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="relative pl-14"
              >
                {/* Timeline dot */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className={`absolute left-3 top-1 w-6 h-6 rounded-full flex items-center justify-center z-10
                    ${index === 0 ? 'bg-blue-accent' : 'bg-blue-accent/50 border-2 border-blue-accent'}`}
                >
                  <div className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-white' : 'bg-blue-accent'}`} />
                </motion.div>
                
                <div className="card group hover:border-blue-accent">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="text-blue-accent">
                        {edu.icon}
                      </div>
                      <h4 className="text-lg font-semibold text-white group-hover:text-blue-accent transition-colors">
                        {edu.institution}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-blue-accent">
                      <HiCalendar />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                  
                  {edu.location && (
                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
                      <HiLocationMarker className="text-xs" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                  
                  <p className="text-gray-300 font-medium mb-2">
                    {edu.degree}
                  </p>
                  
                  <div className="flex items-center gap-3 mb-2">
                    {edu.cgpa && (
                      <span className="px-2 py-1 bg-blue-accent/10 text-blue-accent rounded-md text-xs">
                        CGPA: {edu.cgpa}
                      </span>
                    )}
                    {edu.percentage && (
                      <span className="px-2 py-1 bg-blue-accent/10 text-blue-accent rounded-md text-xs">
                        Percentage: {edu.percentage}
                      </span>
                    )}
                  </div>
                  
                  {edu.description && (
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                  
                  {/* Decorative element */}
                  <div className="absolute bottom-0 right-0 w-16 h-16 bg-blue-accent/5 rounded-full blur-xl group-hover:bg-blue-accent/10 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Statistics at the bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-12 pt-8 border-t border-gray-800"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-xl font-bold text-blue-accent mb-1">LPU</div>
            <div className="text-gray-500 text-xs">Current University</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-xl font-bold text-blue-accent mb-1">KV ONGC</div>
            <div className="text-gray-500 text-xs">School Education</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-xl font-bold text-blue-accent mb-1">2027</div>
            <div className="text-gray-500 text-xs">Graduation Year</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-xl font-bold text-blue-accent mb-1">CS</div>
            <div className="text-gray-500 text-xs">Computer Science</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default About;