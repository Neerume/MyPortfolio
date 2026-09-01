import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";

const Skills = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="skills"
      className="py-16 sm:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4">
          My <span className="text-blue-500">Skills</span>
        </h2>

        <p className="text-gray-400 text-center text-sm sm:text-base max-w-2xl mx-auto mb-10 sm:mb-16">
          Technologies and tools I work with.
        </p>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            max-w-6xl
            mx-auto
          "
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-gray-900
                rounded-2xl
                p-5
                sm:p-6
                shadow-md
                hover:shadow-lg
                hover:shadow-green-300/20
                hover:-translate-y-2
                transition-all
                duration-300
                cursor-pointer
              "
            >
              {/* Icon + Category */}
              <div className="flex items-center mb-4">
                <skill.icon className="text-3xl sm:text-4xl text-blue-400" />

                <h3 className="ml-3 text-lg sm:text-xl font-semibold">
                  {skill.category}
                </h3>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="
                      bg-gray-800
                      rounded-full
                      text-xs
                      sm:text-sm
                      px-3
                      py-1
                      text-gray-300
                    "
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
