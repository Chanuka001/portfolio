"use client";

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section 
    id="home"
    className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl"
      >
        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Hi, I’m{" "}
          <span className="text-blue-600 dark:text-blue-400">
            Chanuka
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400">
  Passionate about technology and open to opportunities in 
  <span className="font-medium text-gray-900 dark:text-gray-200">
    Software Development, QA, AI, DevOps, and other IT fields
  </span>.
</p>



        {/* CTA Buttons */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          {/* Primary CTA */}
          <a
            href="#projects"
            className="
              inline-flex items-center justify-center
              rounded-xl px-6 py-3
              bg-blue-600 text-white
              dark:bg-blue-500
              font-medium
              hover:bg-blue-700 dark:hover:bg-blue-400
              transition
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          >
            View Projects
          </a>

          {/* Secondary CTA */}
          <a
            href="/Chanuka-CV.pdf"
            download
            className="
              inline-flex items-center justify-center
              rounded-xl px-6 py-3
              border border-blue-600 dark:border-blue-400
              text-blue-600 dark:text-blue-400
              hover:bg-blue-50 dark:hover:bg-blue-950
              transition
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          >
            Download CV
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-8 flex justify-center gap-6">
          <a
            href="https://github.com/Chanuka001"
            target="_blank"
            aria-label="GitHub"
            className="
              text-gray-600 dark:text-gray-400
              hover:text-blue-600 dark:hover:text-blue-400
              transition
            "
          >
            <Github className="w-6 h-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/chanuka-dilshan-0067682b4/"
              target="_blank"
            aria-label="LinkedIn"
            className="
              text-gray-600 dark:text-gray-400
              hover:text-blue-600 dark:hover:text-blue-400
              transition
            "
          >
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
        
        

      </motion.div>
      <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1 }}
  className="absolute bottom-8 text-sm text-gray-400"
>
  Scroll ↓
</motion.div>

      
    </section>
  );
}
