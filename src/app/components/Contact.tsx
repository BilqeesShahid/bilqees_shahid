"use client";

import { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    projectType: "Web Development",
    message: "",
  });
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "ed6f5847-3d77-4390-a179-e2b8a96e3b56", // Replace with your actual key
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          subject: `New message: ${form.projectType}`,
          message: form.message,
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          projectType: "Web Development",
          message: "",
        });

        toast.success("Message sent successfully! 🎉", {
          style: {
            border: "1px solid #9333ea",
            padding: "12px 16px",
            color: "#fff",
            background:
              "linear-gradient(to right, #6366f1, #ec4899, #a855f7)",
            borderRadius: "10px",
            fontWeight: "500",
            textAlign: "center",
          },
          iconTheme: {
            primary: "#fff",
            secondary: "#9333ea",
          },
        });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (err) {
      console.error(err);
      toast.error("There was an error sending the message. Please try again.");
    }
  }

  return (
    <div id="contact" className="grid grid-cols-1 md:grid-cols-2 gap-8 default-paddings">
      <Toaster position="top-right" />

      {/* Left Section */}
     <div className="flex flex-col items-center text-center md:items-start md:text-left" data-aos="zoom-in-up">
      <h3 className="text-2xl font-semibold">Let's Work Together</h3>

        {/* Gradient underline */}
        <div className="flex justify-center md:justify-start md:ml-14">
          <div className="w-24 h-1 mt-3 rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500"></div>
        </div>

        <p className="text-base mt-3 text-center md:text-left w-1/2">
          Ready to start your next project? Get in touch and let’s discuss how I
          can help bring your ideas to life.
        </p>

        {/* Contact Info */}
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <MdEmail className="w-5 h-5 text-indigo-500" />
            <strong>Email:</strong>
            <span>bilqeesshahid@gmail.com</span>
          </div>

          <div className="flex items-center gap-2">
            <MdPhone className="w-5 h-5 text-pink-500" />
            <strong>Phone:</strong>
            <span>+92 321 1234567</span>
          </div>

          <div className="flex items-center gap-2">
            <MdLocationOn className="w-5 h-5 text-purple-500" />
            <strong>Location:</strong>
            <span>Karachi, Pakistan</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-6 space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <a
              href="https://www.linkedin.com/in/bilqees-shahid-a18980300/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-pink-500 transition-transform transform hover:scale-110"
            >
              <FaLinkedin size={24} />
            </a>
            <span>Follow me on LinkedIn</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/BilqeesShahid"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              <FaGithub size={24} />
            </a>
            <span>Check my GitHub</span>
          </div>
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-xl shadow-lg 
                   bg-white/80 dark:bg-[#1a1a1a]/80 
                   border border-gray-200 dark:border-gray-700 
                   backdrop-blur-sm transition-transform hover:scale-[1.01]" data-aos="zoom-in-up"
      >
        <div className="grid grid-cols-2 gap-3">
          <input
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
            placeholder="First Name"
            className="p-2 rounded-lg border w-full 
                       bg-transparent text-gray-800 dark:text-gray-100 
                       border-gray-300 dark:border-gray-700 
                       focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none"
          />
          <input
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Last Name"
            className="p-2 rounded-lg border w-full 
                       bg-transparent text-gray-800 dark:text-gray-100 
                       border-gray-300 dark:border-gray-700 
                       focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="mt-3">
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            placeholder="Email"
            className="w-full p-2 rounded-lg border 
                       bg-transparent text-gray-800 dark:text-gray-100 
                       border-gray-300 dark:border-gray-700 
                       focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
          />
        </div>

        <div className="mt-3">
          <select
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className="w-full p-2 rounded-lg border 
                       bg-transparent text-gray-800 dark:text-gray-100 
                       border-gray-300 dark:border-gray-700 
                       focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none"
          >
            <option>Web Development</option>
            <option>AI APP</option>
            <option>API Integration & Testing</option>
            <option>UI/UX Design</option>
            <option>Other</option>
          </select>
        </div>

        <div className="mt-3">
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Message"
            className="w-full p-2 rounded-lg border h-28 
                       bg-transparent text-gray-800 dark:text-gray-100 
                       border-gray-300 dark:border-gray-700 
                       focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
          />
        </div>

        <div className="mt-4">
          <button
            type="submit"
            className="w-full py-2 font-semibold rounded-lg 
                       text-white bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 
                       hover:opacity-90 transition"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}
