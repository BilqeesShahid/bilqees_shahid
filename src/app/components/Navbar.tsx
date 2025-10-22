"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import { BiCodeAlt } from "react-icons/bi";
export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-opacity-60 backdrop-blur sticky top-0 z-40 
                 shadow-[0_2px_10px_rgba(0,0,0,0.1)] 
                 dark:shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
    >
      <div className="container flex items-center justify-between py-3">
      <Link
  href="/"
  className="flex items-center gap-2 font-extrabold text-lg transition-all"
>
  {/* Gradient Icon (works perfectly now) */}
  <FaCode
    className="text-2xl"
    style={{
      background: "linear-gradient(to right, #6366F1, #EC4899, #A855F7)", // indigo → pink → purple
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}/>
    {/* Gradient Text */}
  <span className="bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
    Bilqees
  </span>
  <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
    .
  </span>
</Link>
         <nav className="flex items-center gap-6">
          <Link href="#skills" className="hidden md:inline">Skills</Link>
          <Link href="#projects" className="hidden md:inline">Projects</Link>
          <Link href="#services" className="hidden md:inline">Services</Link>
          <Link href="#contact" className="hidden md:inline">Contact</Link>
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}
