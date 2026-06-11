import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "RecipeNest",
    description:
      "Full-stack recipe sharing application with authentication, likes, comments, and recipe management.",
    demo: "https://recipenest-one.vercel.app",
    github: "https://github.com/Neerume/RecipeNest",
  },
  {
    title: "Project 2",
    description: "Description of your second project.",
    demo: "#",
    github: "#",
  },
  {
    title: "Project 3",
    description: "Description of your third project.",
    demo: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: false }}
      className="py-16"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          My <span className="text-blue-500">Projects</span>
        </h2>

        <p className="text-gray-400 text-center pt-3 mb-12">
          My projects along the learning path
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-gray-900
                border
                border-gray-700
                rounded-xl
                p-6
                hover:-translate-y-2
                hover:border-blue-500
                transition-all
                duration-300
                shadow-lg
              "
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex gap-3">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    bg-blue-500
                    hover:bg-blue-600
                    px-4
                    py-2
                    rounded-lg
                    font-medium
                  "
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    border
                    border-gray-500
                    hover:border-white
                    px-4
                    py-2
                    rounded-lg
                    font-medium
                  "
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;