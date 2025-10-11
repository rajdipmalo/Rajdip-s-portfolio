"use client";

import { motion } from "framer-motion";
import {
  BiLogoTypescript, BiLogoTailwindCss, BiLogoFlask, BiLogoMongodb, BiLogoVuejs
} from "react-icons/bi";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact, FaHtml5, FaCss3, FaNodeJs, FaPython, FaAws, FaGitAlt, FaDocker, FaCuttlefish, FaDatabase, FaLinux } from "react-icons/fa";
import { SiExpress, SiFirebase, SiMysql, SiPostgresql, SiBootstrap, SiPostman, SiVercel } from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { AiOutlineOpenAI } from "react-icons/ai";

const techStack = [
  { name: "C", badge: FaCuttlefish }, 
  { name: "C++", badge: FaCuttlefish }, 
  { name: "Python", badge: FaPython }, 
  { name: "JavaScript", badge: IoLogoJavascript }, 
  { name: "TypeScript", badge: BiLogoTypescript },
  { name: "React", badge: FaReact }, 
  { name: "Next.js", badge: RiNextjsFill }, 
  { name: "Vue.js", badge: BiLogoVuejs }, 
  { name: "HTML5", badge: FaHtml5 }, 
  { name: "CSS3", badge: FaCss3 }, 
  { name: "Tailwind", badge: BiLogoTailwindCss }, 
  { name: "Bootstrap", badge: SiBootstrap },
  { name: "Node.js", badge: FaNodeJs }, 
  { name: "Express", badge: SiExpress }, 
  { name: "Flask", badge: BiLogoFlask },
  { name: "MongoDB", badge: BiLogoMongodb }, 
  { name: "MySQL", badge: SiMysql }, 
  { name: "PostgreSQL", badge: SiPostgresql }, 
  { name: "SQLite", badge: FaDatabase }, 
  { name: "AWS", badge: FaAws }, 
  { name: "Docker", badge: FaDocker }, 
  { name: "Vercel", badge: SiVercel },
  { name: "Git", badge: FaGitAlt }, 
  { name: "Postman", badge: SiPostman }, 
  { name: "Firebase", badge: SiFirebase }, 
  { name: "OpenAI", badge: AiOutlineOpenAI },
  { name: "Linux", badge: FaLinux },
];

export default function TechStackCard() {
  return (
    <div className="container mx-auto py-6 px-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
      {techStack.map((tech, index) => {
        const Icon = tech.badge;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.07 }}
            className="
              max-w-[220px] 
              bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm 
              border border-white/20 dark:border-white/10 
              p-4 rounded-lg 
              shadow-md dark:shadow-[0_0_10px_rgba(94,234,212,0.3)]
              flex items-center space-x-3 
              hover:scale-105 hover:shadow-lg 
              transition-all duration-300
            "
          >
            {Icon && <Icon className="h-6 w-6 text-teal-400" />}
            <span className="text-gray-900 dark:text-white text-sm md:text-base">{tech.name}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
