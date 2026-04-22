import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RiImageAiLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-dark-800/50 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-brand-500 to-purple-500 rounded-lg flex items-center justify-center">
                <RiImageAiLine className="text-white text-sm" />
              </div>
              <span className="font-display text-lg font-bold text-gradient">
                Aksify
              </span>
            </Link>
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Aksify · Powered by Unsplash
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            <Link
              to="/about"
              className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              About
            </Link>
            <span className="text-slate-700">·</span>
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Unsplash
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Musaeeb-Zahir"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-dark-700 border border-white/6 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/15 hover:bg-dark-600 transition-all"
            >
              <FaGithub className="text-base" />
            </a>
            <a
              href="https://www.linkedin.com/in/musaeeb-zahir-96a6ba2a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-dark-700 border border-white/6 flex items-center justify-center text-slate-500 hover:text-blue-400 hover:border-blue-500/30 hover:bg-dark-600 transition-all"
            >
              <FaLinkedin className="text-base" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
