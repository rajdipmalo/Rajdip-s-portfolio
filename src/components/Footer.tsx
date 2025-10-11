"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.2)] rounded-t-xl py-6">
      <div className="max-w-7xl mx-auto text-center text-gray-900 dark:text-white flex flex-col sm:flex-row items-center justify-center gap-4">
        <span>© {new Date().getFullYear()} Rajdip. All rights reserved.</span>
        <div className="flex space-x-4">
          <a
            href="https://github.com/rajdipmalo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-500 hover:text-teal-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/rajdip-m"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-500 hover:text-teal-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com/rajdipmalo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-500 hover:text-teal-400 transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
