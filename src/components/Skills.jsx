import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiPython, 
  SiCplusplus, 
  SiHtml5, 
  SiCss3, 
  SiJavascript,
  SiMysql,
  SiPowerbi,
  SiGit,
  SiPandas,
  SiNumpy,
  SiScikitlearn
} from 'react-icons/si';
import { 
  FaChartLine, 
  FaDatabase, 
  FaCode,
  FaLaptopCode,
  FaChartBar,
  FaJava,
  FaChartPie
} from 'react-icons/fa';
import { BiBarChart } from 'react-icons/bi';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "💻 Programming Languages",
      icon: <FaCode className="text-2xl" />,
      skills: [
        { name: "Python", level: 90, icon: <SiPython /> },
        { name: "C++", level: 85, icon: <SiCplusplus /> },
        { name: "Java", level: 80, icon: <FaJava /> },
      ]
    },
    {
      title: "🌐 Frameworks & Web",
      icon: <FaLaptopCode className="text-2xl" />,
      skills: [
        { name: "HTML", level: 85, icon: <SiHtml5 /> },
        { name: "CSS", level: 80, icon: <SiCss3 /> },
        { name: "JavaScript", level: 75, icon: <SiJavascript /> },
      ]
    },
    {
      title: "🛠️ Tools & Platforms",
      icon: <FaChartBar className="text-2xl" />,
      skills: [
        { name: "MySQL", level: 80, icon: <SiMysql /> },
        { name: "Power BI", level: 85, icon: <SiPowerbi /> },
        { name: "Excel", level: 90, icon: <FaChartLine /> },
        { name: "Git", level: 75, icon: <SiGit /> },
      ]
    },
    {
      title: "📊 DBMS & Libraries",
      icon: <FaDatabase className="text-2xl" />,
      skills: [
        { name: "Pandas", level: 85, icon: <SiPandas /> },
        { name: "NumPy", level: 85, icon: <SiNumpy /> },
        { name: "Scikit-learn", level: 80, icon: <SiScikitlearn /> },
        { name: "Seaborn", level: 75, icon: <BiBarChart /> },
        { name: "Matplotlib", level: 80, icon: <FaChartPie /> },
      ]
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
      <h2 className="section-title">Skills & Expertise</h2>
      
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="card hover:shadow-2xl hover:shadow-blue-accent/10 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-800">
              <div className="text-blue-accent text-3xl">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{category.title}</h3>
            </div>
            
            <div className="space-y-5">
              {category.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.05 }}
                  className="group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-accent text-xl">{skill.icon}</span>
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-gray-400">{skill.level}%</span>
                  </div>
                  
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                      className="h-full bg-gradient-to-r from-blue-accent to-blue-light rounded-full relative"
                    >
                      <div className="absolute inset-0 bg-white/20 rounded-full" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;