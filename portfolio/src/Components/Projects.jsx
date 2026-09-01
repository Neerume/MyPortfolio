import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "RecipeNest",
    description:
      "Full-stack recipe sharing application built with React and ASP.NET Core Web API. Frontend is deployed, backend API source code available on GitHub.",
    demo: "https://recipenest-one.vercel.app",
    github: "https://github.com/Neerume/RecipeNest",
  },
  {
    title: "Cafe Landing Page",
    description:
      "Responsive cafe landing page built with React showcasing UI design and modern layout principles.",
    demo: "https://react-projects-iria.vercel.app/",
    github: "https://github.com/Neerume/React-Projects/tree/main/Cafe_Website",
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
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="projects"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center">
          My <span className="text-blue-500">Projects</span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base lg:text-lg text-center pt-3 mb-10 sm:mb-12">
          My projects along the learning path
        </p>

        {/* Project Cards */}
        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          lg:gap-8
          max-w-6xl
          mx-auto
        "
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="
                bg-gray-900
                border
                border-gray-700
                rounded-xl
                p-5
                sm:p-6
                flex
                flex-col
                h-full
                hover:-translate-y-2
                hover:border-blue-500
                transition-all
                duration-300
                shadow-lg
                hover:shadow-blue-500/10
              "
            >
              {/* Project title */}
              <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base leading-6 sm:leading-7 mb-6 flex-grow">
                {project.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col xs:flex-row sm:flex-row gap-3 mt-auto">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    bg-blue-500
                    hover:bg-blue-600
                    px-4
                    py-2.5
                    rounded-lg
                    font-medium
                    text-center
                    transition
                    duration-300
                    w-full
                    sm:w-auto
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
                    hover:bg-gray-800
                    px-4
                    py-2.5
                    rounded-lg
                    font-medium
                    text-center
                    transition
                    duration-300
                    w-full
                    sm:w-auto
                  "
                >
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
