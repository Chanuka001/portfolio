"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Pharmacy Management System",
    description:
      "Pharmacy Management System is a web-based application that helps manage medicines, orders, and customer details in a pharmacy. It reduces manual work and makes pharmacy operations faster and more efficient.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/your-username/pharmacy-management-system",
    video: "https://www.youtube.com/embed/s8y-m8ofzcM",
  },
  {
    title: "Medicine Ordering System",
    description:
      "Ceylon Care is an online pharmacy ordering system that allows users to browse medicines and place orders easily. The project focuses on a simple user interface and a smooth ordering process to improve access to pharmacy services.",
    tech: ["Java", "MySQL", "JDBC"],
    github: "https://github.com/your-username/medicine-ordering-system",
    video: "https://www.youtube.com/embed/jOYUtjq85I0",
  },
  {
    title: "Website Redesign (Figma)",
    description:
      "A modern website redesign created in Figma, focusing on clean UI, improved UX, and responsive layout principles.",
    tech: ["Figma", "UI/UX Design"],
    github: "https://github.com/your-username/figma-redesign",
    video: "https://www.youtube.com/embed/7q0nkSMDMgA",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="border rounded-xl p-6 shadow-sm dark:border-gray-800"
          >
            {/* Video */}
            <iframe
              src={project.video}
              className="w-full h-56 rounded-lg"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {/* Title */}
            <h3 className="text-xl font-semibold mt-4">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="
                    text-sm px-3 py-1 rounded-full
                    bg-gray-100 text-gray-800
                    dark:bg-gray-800 dark:text-gray-200
                  "
                >
                  {t}
                </span>
              ))}
            </div>

            {/* GitHub link */}
            <a
              href={project.github}
              target="_blank"
              className="inline-block mt-4 text-blue-600 dark:text-blue-400 font-medium"
            >
              View on GitHub →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
