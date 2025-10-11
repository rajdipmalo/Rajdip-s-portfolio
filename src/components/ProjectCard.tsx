"use client";

import { Project } from "@/types";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

export default function ProjectCard({ project }: { project: Project }) {
  const handleCardClick = () => { if (project.url) window.open(project.url, "_blank"); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={handleCardClick}
      className="group cursor-pointer bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm p-6 rounded-xl shadow-md dark:shadow-[0_0_10px_rgba(94,234,212,0.3)] hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 relative mb-12 border border-gray-200 dark:border-gray-700"
    >
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
      <p className="text-gray-700 dark:text-gray-300 mb-3 line-clamp-3">{project.description}</p>

      {project.techStack && project.techStack.length > 0 && (
        <div className="mt-3">
          <h4 className="text-sm font-semibold text-teal-400 uppercase tracking-wide mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span key={index} className="bg-teal-100 dark:bg-teal-700 text-teal-700 dark:text-teal-100 text-xs font-medium px-3 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-5" onClick={(e) => e.stopPropagation()}>
        {project.url && (
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-teal-500 hover:text-teal-400 font-medium transition-colors">
            <FiExternalLink className="text-lg" /> <span>View Project</span>
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-teal-400 transition-colors">
            <FaGithub size={18} /> <span>GitHub</span>
          </a>
        )}
      </div>

      <div className="absolute inset-0 rounded-xl bg-teal-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
}
