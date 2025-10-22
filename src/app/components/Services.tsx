"use client";

import { motion } from "framer-motion";
import { FaPalette, FaCode, FaCogs } from "react-icons/fa";
import { RiTestTubeLine } from "react-icons/ri";
 

const services = [
  {
    title: "UI/UX Design",
    icon: <FaPalette className="text-3xl text-indigo-500" />,
    items: [
      "User Research — understanding user needs and behaviors",
      "Wireframing — creating structural layouts and navigation flows",
      "Visual Design — applying colors, typography, and aesthetics"
    ],
    tools: ["Figma", "UX Pilot", "Loveable"]
  },
  {
    title: "Web Development",
    icon: <FaCode className="text-3xl text-pink-500" />,
    items: [
      "Frontend — building responsive and interactive UIs",
      "Backend — server-side logic and database integration",
      "API Integration — connecting front-end with data services"
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Firebase"]
  },
  {
    title: "API Testing",
    icon: <RiTestTubeLine className="text-3xl text-purple-500" />,
    items: [
      "Postman — testing API endpoints and responses",
      "Manual Testing — verifying request handling and edge cases"
    ],
    tools: ["Postman", "Thunder Client"]
  }
];

export default function Services() {
  return (
    <div id="services" className="text-center default-paddings">
      {/* 🌟 Heading */}
      <h3 className="text-3xl font-bold tracking-tight">
        Services
      </h3>
      <div className="w-24 h-1 mx-auto mt-3 rounded-full 
      bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500"></div>

      {/* 📝 Description */}
      <p className="text-base mt-4">
        Comprehensive solutions for your digital needs
      </p>

      {/* 💼 Service Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-4" data-aos="zoom-in-up">
        {services.map((s, idx) => (
          <motion.div
            key={s.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            variants={{
              hidden: { y: 10, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            className="p-6 rounded-xl shadow-lg bg-white/80 dark:bg-[#1a1a1a]/80 
                 border-2 border-transparent bg-clip-padding
                 relative flex flex-col items-center justify-center 
                 transition-transform hover:scale-105 hover:shadow-2xl
                 before:absolute before:inset-0 before:-z-10 before:rounded-xl
                 before:bg-gradient-to-r before:from-indigo-500 before:via-pink-500 before:to-purple-500
                 before:content-['']"
          >
            {/* Icon */}
            <div className="mb-3">{s.icon}</div>

            {/* Title */}
            <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
              {s.title}
            </h4>

            {/* Items */}
            <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300 text-left">
              {s.items.map((it) => (
                <li key={it} className="flex items-start gap-2">
                  <FaCogs className="mt-1 text-indigo-500 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            {/* Tools */}
            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 font-medium mb-1">
                Tools Used:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {s.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-1 text-xs rounded-md bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 text-white font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
 