"use client";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const demoProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    desc: "React + Next.js + Mock data",
    img: "/assests/pro2.jpg",
    github: "https://github.com/BilqeesShahid/bs-ecom-addcart",
    vercel: "https://bs-ecom-addcart.vercel.app/",
  },
  {
    id: 2,
    title: "Professional Resume Builder",
    desc: "HTML + CSS",
    img: "/assests/pro3.jpg",
    github: "https://github.com/BilqeesShahid/bjbuildresume",
    vercel: "https://bjbuildresume.vercel.app/",
  },
  {
    id: 3,
    title: "AgriAgent AI App",
    desc: "Next.js + TailwindCSS + OpenAI SDK",
    img: "/assests/pro5.jpg",
    github: "",
    vercel: "https://studio--studio-4938610023-2f0b9.us-central1.hosted.app/",
  },
  {
    id: 4,
    title: "FullStack Nike App",
    desc: "React + Next.js + Sanity (CMS)",
    img: "/assests/pro1.jpg",
    github: "https://github.com/BilqeesShahid/bsfullstack_hackathon",
    vercel: "https://bsfullstack-hackathon.vercel.app/",
  },
  {
    id: 5,
    title: "Professional Portfolio",
    desc: "Next.js + TypeScript + CSS",
    img: "/assests/pro4.jpg",
    github: "https://github.com/BilqeesShahid/bsportfolio_css",
    vercel: "https://bsportfolio-css.vercel.app/",
  },
  {
    id: 6,
    title: "Project Using API Fetch",
    desc: "Next.js + TailwindCSS",
    img: "/assests/pro6.jpg",
    github: "https://github.com/BilqeesShahid/bs-api-fetch",
    vercel: "https://bs-api-fetch.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="text-center default-paddings">
      {/* Header */}
      <div className="px-4 mb-10">
        <h3 className="text-3xl font-bold">
          Featured Projects
        </h3>
        <div className="w-24 h-1 mx-auto mt-3 rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500"></div>
        <p className="text-base mt-4">
          A showcase of my recent work
        </p>
      </div>

      {/* Projects Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 px-4" data-aos="zoom-in-up" >
        {demoProjects.map((p, idx) => (
          <motion.div
            key={p.id}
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
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-44 object-cover rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
            />
            <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
              {p.title}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              {p.desc}
            </p>

            {/* Icons Section */}
            <div className="flex justify-center gap-6 mt-5">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                title="View Code on GitHub"
              >
                <FaGithub size={22} />
              </a>

              <a
                href={p.vercel}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                title="View Live Demo"
              >
                <FaExternalLinkAlt size={20} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
