"use client";

import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiFirebase,
  SiOpenai,
} from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";

const skills = [
  { name: "HTML5", icon: <SiHtml5 className="text-orange-500 text-4xl" /> },
  { name: "CSS3", icon: <SiCss3 className="text-blue-500 text-4xl" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-4xl" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600 text-4xl" /> },
  { name: "React", icon: <SiReact className="text-cyan-400 text-4xl" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-gray-900 dark:text-white text-4xl" /> },
  { name: "Python", icon: <SiPython className="text-yellow-500 text-4xl" /> },
  { name: "Firebase", icon: <SiFirebase className="text-amber-500 text-4xl" /> },
  { name: "OpenAI SDK", icon: <SiOpenai className="text-green-400 text-4xl" /> },
  { name: "MCP", icon: <GiArtificialIntelligence className="text-purple-500 text-4xl" /> },
  { name: "Prompt Engineering", icon: <GiArtificialIntelligence className="text-pink-500 text-4xl" /> },
  { name: "Context Engineering", icon: <GiArtificialIntelligence className="text-indigo-500 text-4xl" /> },
];

export default function Skills() {
  return (
    <div  id="skills" className= "text-center default-paddings" >
      {/* 🌟 Heading */}
      <h3 className="text-3xl font-bold tracking-tight">
        Skills & Expertise
      </h3>
        <div className="w-24 h-1 mx-auto mt-3 rounded-full
         bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500"  ></div>
      {/* 📝 Description */}
      <p className="text-base mt-2">
        Technologies and tools I use to bring ideas to life
      </p>

      {/* 💡 Skill Cards */}
      <motion.div
        className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            className="p-6 rounded-xl shadow-lg bg-white/80 dark:bg-[#1a1a1a]/80 
                       border border-gray-200 dark:border-gray-700 
                       flex flex-col items-center justify-center transition-transform 
                       hover:scale-105 hover:shadow-2xl"
            variants={{
              hidden: { y: 10, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
          >
            {skill.icon}
            <div className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">
              {skill.name}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
