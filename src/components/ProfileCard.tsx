"use client";

import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaLinkedin, FaDownload } from "react-icons/fa";

export default function ProfileCard() {
  const handleDownloadResume = () => {
    window.open(
      "https://drive.google.com/file/d/1KexZh6bL0OcrgCnbuqfgE8fu6ZwsBvBj/view?usp=drive_link",
      "_blank"
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.15)] flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto border border-gray-100 dark:border-gray-700 mb-12"
    >
      {/* Left: Profile Image */}
      <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8 flex flex-col items-center">
        <img
          src="/rajdipmalo.jpg"
          alt="Rajdip Malo"
          className="w-36 h-36 rounded-full border-4 border-teal-400 shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.3)]"
        />
        <div className="flex space-x-5 mt-4">
          <a href="https://github.com/rajdipmalo" target="_blank" rel="noopener noreferrer">
            <FaGithub className="text-teal-500 hover:text-teal-400 text-2xl cursor-pointer transition-colors" />
          </a>
          <a href="https://twitter.com/rajdipmalo" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="text-teal-500 hover:text-teal-400 text-2xl cursor-pointer transition-colors" />
          </a>
            <a href="https://www.linkedin.com/in/rajdip-m" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-teal-500 hover:text-teal-400 text-2xl cursor-pointer transition-colors" />
          </a>
        </div>
      </div>

      {/* Right: Info Section */}
      <div className="flex-1 text-center md:text-left w-full">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Rajdip Malo
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm md:text-base">
          Detail-oriented and passionate Full Stack Web Developer pursuing B.Tech
          in Metallurgical and Materials Engineering at NIT Durgapur. Proficient
          in C, C++, Python, and JavaScript with experience in React, Node.js,
          Express.js, and Flask. Skilled in MongoDB and MySQL for backend
          management and RESTful APIs.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-500 dark:text-gray-400 text-sm mb-4">
          <span>Durgapur, India</span>
        </div>

        {/* Contact + Download Resume */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-4">
          <div className="text-gray-600 dark:text-gray-400 text-sm text-center sm:text-left">
            <p>📞 +91-8981244845</p>
            <p>📧 malorajdip14@gmail.com</p>
          </div>

          <button
            onClick={handleDownloadResume}
            className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors flex items-center shadow-md dark:shadow-[0_0_10px_rgba(94,234,212,0.4)]"
          >
            <FaDownload className="mr-2" /> Download Resume
          </button>
        </div>
      </div>
    </motion.div>
  );
}
