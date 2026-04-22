import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RiImageAiLine } from "react-icons/ri";
import { GoGoal } from "react-icons/go";
import { FaLightbulb } from "react-icons/fa6";
import {
  SiRedux,
  SiTailwindcss,
  SiVite,
  SiReactrouter,
  SiUnsplash,
} from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
const techStack = [
  {
    name: "React.js",
    icon: <FaReact />,
    desc: "Frontend UI library",
    color: "from-cyan-500/10 to-cyan-500/5 border-cyan-500/20 text-cyan-400",
  },
  {
    name: "Redux Toolkit",
    icon: <SiRedux />,
    desc: "State management",
    color:
      "from-purple-500/10 to-purple-500/5 border-purple-500/20 text-purple-400",
  },
  {
    name: "Unsplash API",
    icon: <SiUnsplash />,
    desc: "Image data source",
    color:
      "from-slate-500/10 to-slate-500/5 border-slate-500/20 text-slate-400",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    desc: "Utility-first styling",
    color: "from-sky-500/10 to-sky-500/5 border-sky-500/20 text-sky-400",
  },
  {
    name: "React Router",
    icon: <SiReactrouter />,
    desc: "Client-side routing",
    color:
      "from-orange-500/10 to-orange-500/5 border-orange-500/20 text-orange-400",
  },
  {
    name: "Vite",
    icon: <SiVite />,
    desc: "Build tool",
    color:
      "from-yellow-500/10 to-yellow-500/5 border-yellow-500/20 text-yellow-400",
  },
];

function About() {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero section */}
      <div className="relative border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/30 via-dark-800 to-dark-900" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-600/15 border border-brand-500/25 rounded-full px-4 py-1.5 text-brand-300 text-sm font-medium mb-6">
            <RiImageAiLine />
            Open Source Project
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-white mb-4">
            About <span className="text-gradient">Aksify</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            A modern image discovery platform built to help users find, save,
            and download world-class photography — completely free.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* About the project */}
        <div className="grid sm:grid-cols-2 gap-6 mb-14">
          <div className="bg-dark-800 border border-white/6 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <GoGoal className="text-red-400" /> Project Goal
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Aksify provides a functional, intuitive platform for browsing and
              downloading stock images from Unsplash's massive library. Users
              can search, filter by category, save favourites, and download in
              high quality.
            </p>
          </div>
          <div className="bg-dark-800 border border-white/6 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <FaLightbulb className="text-yellow-400" /> Why I Built It
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              This project demonstrates real-world React patterns including
              Redux state management, protected routes, API integration,
              localStorage persistence, and a polished, production-grade UI.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-5 bg-gradient-to-b from-brand-500 to-purple-500 rounded-full" />
            <h2 className="text-xl font-bold text-white">Tech Stack</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className={`bg-gradient-to-br ${tech.color} border rounded-2xl p-4 transition-transform hover:-translate-y-0.5`}
              >
                <div className="text-2xl mb-2">{tech.icon}</div>
                <h4 className="text-sm font-bold text-white">{tech.name}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Card */}
        <div className="bg-gradient-to-br from-brand-900/30 via-dark-800 to-dark-800 border border-brand-500/20 rounded-2xl p-6 sm:p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl shadow-glow">
            <CgProfile />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Musaeeb Zahir</h3>
          <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">
            Front-end developer passionate about clean code and great user
            experiences.
          </p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://github.com/Musaeeb-Zahir"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-dark-700 border border-white/8 rounded-xl text-sm text-slate-300 hover:text-white hover:border-white/20 transition-all"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/musaeeb-zahir-96a6ba2a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600/15 border border-blue-500/30 rounded-xl text-sm text-blue-400 hover:text-blue-300 hover:border-blue-400/40 transition-all"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
