"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import ParticlesHero from "./ParticlesHero";
import ChatBot from "./ChatBot";

export default function Hero() {
  const words = ["Bilqees Shahid", "Electronic Engineer", "Web Developer", "UI/UX Designer"];
  const [currentWord, setCurrentWord] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing effect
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
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 overflow-hidden default-paddings">
   
      {/* 🔹 Hero Image */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-center mb-8"
      >
        <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-tr from-indigo-500 via-pink-400 to-purple-400 shadow-xl flex items-center justify-center">
          <img
            src="/assests/hero.webp"
            alt="Bilqees Shahid"
            className="w-44 h-44 sm:w-60 sm:h-60 lg:w-68 lg:h-68 rounded-full object-cover border-4 border-white/50 shadow-md"
          />
        </div>
      </motion.div>

      {/* 🔹 Hero Text */}
      <div className="max-w-4xl">
        <motion.h1
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
  className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight"
>
  Hello, I'm{" "}
  <span className="bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 bg-clip-text text-transparent whitespace-nowrap">
    {currentWord}
    <span className="border-r-2 border-pink-500 animate-pulse ml-1" />
  </span>
</motion.h1>


        <p className="mt-5 text-base sm:text-lg max-w-xl mx-auto">
          I craft digital experiences that blend beautiful design with seamless functionality.
          Let’s bring your vision to life.
        </p>

        {/* 🔹 Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link
            href="#projects"
            className="inline-block px-6 py-2.5 rounded-lg text-white font-medium shadow-md 
            bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 
            hover:opacity-90 hover:scale-105 transition-transform duration-300"
          >
            View My Work
          </Link>

          <a
            href="/assests/ResumeBilqeesShahid.pdf"
            download
            className="inline-block px-6 py-2.5 rounded-lg border font-medium
            hover:bg-white/10 transition duration-300"
          >
            Download CV
          </a>
        </div>
         <ChatBot/>
      </div>
    </section>
  );
}
