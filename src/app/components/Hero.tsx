"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Hero() {
  const words = ["Bilqees Shahid", "Electronic Engineer", "Web Developer", "UI/UX Designer"];
  const [currentWord, setCurrentWord] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (index === words.length) setIndex(0);

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));

      if (!deleting && subIndex === words[index].length) {
        setTimeout(() => setDeleting(true), 800);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, deleting ? 70 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  useEffect(() => {
    setCurrentWord(words[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section className="default-paddings">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Column */}
        <div>
          <div className="mb-4 text-sm text-green-600">
            Available for new projects
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            Hello, I'm{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              {currentWord}
              <span className="border-r-2 border-pink-500 animate-pulse ml-1" />
            </span>{" "}
            
          </motion.h1>

          <p className="mt-4 max-w-xl">
            I craft digital experiences that blend beautiful design with
            seamless functionality. Let’s bring your vision to life.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 justify-center sm:justify-start">
            <Link
              href="#projects"
              className="inline-block px-4 py-1.5 rounded-lg text-sm text-white font-medium shadow-md 
               bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 
               hover:opacity-90 hover:scale-105 transition-transform duration-300
               sm:px-6 sm:py-2.5 sm:text-base"
            >
              View My Work
            </Link>

            <a
              href="/assests/ResumeBilqeesShahid.pdf"
              className="inline-block px-4 py-1.5 rounded-lg border text-sm font-medium
               hover:bg-gray-100 transition duration-300
               sm:px-5 sm:py-2 sm:text-base"
              download
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Right Column (Image) */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-center"
        >
         <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-tr from-primary-50 to-white shadow-lg flex items-center justify-center transition-all duration-300">
          <img
          src="/assests/hero.webp"
          alt="Hero"
          className="w-52 h-52 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full object-cover"
  />
</div>
  </motion.div>
    </div>
    </section>
  );
}
