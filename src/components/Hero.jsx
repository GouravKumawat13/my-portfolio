import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-[90vh] text-center">
      <motion.img
        src="/yourphoto.png"
        alt="Your Photo"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, type: "spring" }}
        className="w-40 h-40 rounded-full shadow-xl mb-6 border-4 border-purple-500"
      />
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl font-bold"
      >
        Hi, I’m <span className="text-purple-400">Gourav Kumawat</span>
      </motion.h1>
      <p className="text-gray-300 mt-2 text-lg">AI Enthusiast | Web Developer | Innovator</p>
      <div className="mt-8 flex gap-6">
        <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-800 rounded-full shadow-lg transition-transform transform hover:scale-110">
          GitHub
        </a>
        <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noreferrer"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-800 rounded-full shadow-lg transition-transform transform hover:scale-110">
          LinkedIn
        </a>
      </div>
    </div>
  );
}
