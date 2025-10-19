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
      <Link href="/" 
        className="flex items-center gap-2 font-semibold text-lg 
        text-white hover:text-primary-400 transition-colors">
        <FaCode className="text-primary-500 text-2xl" />
         Bilqees<span className="text-primary-600">.</span>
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
