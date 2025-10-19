export default function Footer() {
  return (
    <footer
      className="py-8 mt-12 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] dark:shadow-[0_-2px_10px_rgba(255,255,255,0.1)]"
    >
      <div className="container flex flex-col md:flex-row items-center justify-center md:justify-between text-center gap-2">
        <div className="text-sm">
          © {new Date().getFullYear()} <span className="font-semibold">Bilqees Shahid</span>
         <div className="w-25 ml-6 h-0.5 mt-1 rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500"></div> 
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Built with ❤️ using Next.js and Tailwind
        </div>
      </div>
    </footer>
  );
}
