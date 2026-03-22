import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiCalendar, 
  HiX, 
  HiDownload,
  HiEye 
} from 'react-icons/hi';
import { 
  FaCertificate, 
  FaFilePdf,
  FaRobot,
  FaMicrochip,
  FaLaptopCode,
  FaChartLine
} from 'react-icons/fa';

const Certificates = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Certificate data with PDF links
  const certificates = [
    {
      id: 1,
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte",
      date: "2024",
      icon: <FaChartLine className="text-3xl" />,
      color: "from-green-500 to-green-700",
      description: "Completed a comprehensive data analytics job simulation involving dataset analysis, business insights generation, and data visualization techniques.",
      skills: ["Data Analysis", "Business Insights", "Data Visualization"],
      pdfUrl: "/certificates/deloitte-analytics.pdf",
      certificateId: "DEL-AN-2024-001"
    },
    {
      id: 2,
      title: "ChatGPT-4 Prompt Engineering",
      issuer: "ChatGPT, Generative AI & LLM",
      date: "2024",
      icon: <FaRobot className="text-3xl" />,
      color: "from-purple-500 to-purple-700",
      description: "Mastered advanced prompt engineering techniques for ChatGPT-4, including generative AI applications and large language model optimization.",
      skills: ["Prompt Engineering", "Generative AI", "LLM"],
      pdfUrl: "/certificates/chatgpt-prompt.pdf",
      certificateId: "AI-PROMPT-2024-002"
    },
    {
      id: 3,
      title: "Introduction to Internet of Things",
      issuer: "NPTEL",
      date: "2024",
      icon: <FaMicrochip className="text-3xl" />,
      color: "from-blue-500 to-blue-700",
      description: "Comprehensive understanding of IoT architecture, protocols, applications, and security considerations in IoT systems.",
      skills: ["IoT Architecture", "Sensors", "Networking"],
      pdfUrl: "/certificates/nptel-iot.pdf",
      certificateId: "NPTEL-IOT-2024-003"
    },
    {
      id: 4,
      title: "Introduction to Hardware and Operating Systems",
      issuer: "IBM",
      date: "2024",
      icon: <FaLaptopCode className="text-3xl" />,
      color: "from-red-500 to-red-700",
      description: "Fundamental understanding of computer hardware components, operating system concepts, and system architecture.",
      skills: ["Hardware", "Operating Systems", "System Architecture"],
      pdfUrl: "/certificates/ibm-hardware.pdf",
      certificateId: "IBM-HWOS-2024-004"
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

  const openCertificateModal = (certificate) => {
    setSelectedCertificate(certificate);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCertificate(null);
  };

  const downloadCertificate = (pdfUrl, title) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header - Left Aligned */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            <h2 className="section-title">
              Certifications
            </h2>
          </motion.div>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="card h-full relative overflow-hidden hover:border-blue-accent transition-all duration-300">
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Certificate Icon with gradient background */}
                <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${cert.color} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-xl bg-dark flex items-center justify-center text-white">
                    {cert.icon}
                  </div>
                </div>
                
                {/* Certificate Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-accent transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <FaCertificate className="text-blue-accent/50 text-xl" />
                  </div>
                  
                  <p className="text-blue-accent font-medium mb-2">{cert.issuer}</p>
                  
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <HiCalendar />
                    <span>{cert.date}</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>
                  
                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-accent/10 text-blue-accent rounded-md text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openCertificateModal(cert)}
                      className="flex-1 px-4 py-2 bg-blue-accent/10 text-blue-accent rounded-lg hover:bg-blue-accent/20 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <HiEye />
                      View Certificate
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => downloadCertificate(cert.pdfUrl, cert.title)}
                      className="px-4 py-2 bg-transparent border border-blue-accent/30 text-blue-accent rounded-lg hover:bg-blue-accent/10 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <HiDownload />
                      PDF
                    </motion.button>
                  </div>
                  
                  {/* Certificate ID */}
                  <div className="mt-4 pt-3 border-t border-gray-800">
                    <p className="text-gray-600 text-xs">
                      Certificate ID: {cert.certificateId}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="text-center p-4 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-3xl font-bold text-blue-accent mb-2">{certificates.length}+</div>
            <div className="text-gray-400 text-sm">Professional Certifications</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-3xl font-bold text-blue-accent mb-2">4</div>
            <div className="text-gray-400 text-sm">Different Domains</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-3xl font-bold text-blue-accent mb-2">2024</div>
            <div className="text-gray-400 text-sm">Latest Certification</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-dark-card/20 backdrop-blur-sm border border-gray-800">
            <div className="text-3xl font-bold text-blue-accent mb-2">100%</div>
            <div className="text-gray-400 text-sm">Completion Rate</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Modal for Viewing Certificate */}
      <AnimatePresence>
        {isModalOpen && selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedCertificate.color} p-0.5`}>
                    <div className="w-full h-full rounded-xl bg-dark flex items-center justify-center">
                      {selectedCertificate.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{selectedCertificate.title}</h3>
                    <p className="text-blue-accent text-sm">{selectedCertificate.issuer}</p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <HiX size={24} />
                </button>
              </div>
              
              {/* Modal Content - PDF Viewer */}
              <div className="p-6">
                <div className="bg-dark rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <FaFilePdf className="text-red-500 text-2xl" />
                      <span className="text-white font-medium">Certificate Document</span>
                    </div>
                    <button
                      onClick={() => downloadCertificate(selectedCertificate.pdfUrl, selectedCertificate.title)}
                      className="px-4 py-2 bg-blue-accent text-white rounded-lg hover:bg-blue-dark transition-all duration-300 flex items-center gap-2 text-sm"
                    >
                      <HiDownload />
                      Download PDF
                    </button>
                  </div>
                  
                  {/* PDF Viewer */}
                  <div className="bg-gray-900 rounded-lg p-8 text-center">
                    <div className="mb-4">
                      <FaFilePdf className="text-red-500 text-6xl mx-auto mb-4" />
                      <p className="text-gray-300 mb-2">Certificate PDF Preview</p>
                      <p className="text-gray-500 text-sm mb-4">
                        {selectedCertificate.title} - {selectedCertificate.issuer}
                      </p>
                    </div>
                    
                    {/* PDF Embed */}
                    <iframe
                      src={`${selectedCertificate.pdfUrl}#toolbar=0`}
                      className="w-full h-96 rounded-lg border border-gray-700"
                      title={selectedCertificate.title}
                    />
                    
                    <div className="mt-4 text-center text-gray-500 text-sm">
                      <p>Click the download button to save this certificate to your device</p>
                    </div>
                  </div>
                </div>
                
                {/* Certificate Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-dark-card/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Certificate ID</p>
                    <p className="text-white font-mono text-sm">{selectedCertificate.certificateId}</p>
                  </div>
                  <div className="bg-dark-card/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Issue Date</p>
                    <p className="text-white">{selectedCertificate.date}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Certificates;