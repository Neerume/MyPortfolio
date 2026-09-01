import React from "react";
import { motion } from "framer-motion";
import { aboutInfo } from "../assets/assets.js";

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
      viewport={{ once: true, amount: 0.2 }}
      id="about"
      className="min-h-screen py-16 sm:py-20 bg-gradient-to-r from-[#1f1f1f] via-[#2f2f2f] to-[#1f1f1f]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12">
          About <span className="text-blue-500">Me</span>
        </h2>

        {/* Image + About text */}
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          {/* Left */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-500 to-green-500 opacity-40 blur-md"></div>

              <motion.img
                whileInView={{ y: [0, -15, 0] }}
                transition={{
                  duration: 1,
                  repeat: 2,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                viewport={{ once: true }}
                className="relative w-full h-full rounded-full object-cover shadow-xl"
                src={aboutInfo[0].image}
                alt="About me"
              />
            </div>
          </div>

          {/* Right */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: "easeOut",
                delay: 0.2,
              }}
              viewport={{ once: true }}
            >
              <p
                className="
                text-gray-300
                text-sm
                sm:text-base
                lg:text-lg
                leading-7
                sm:leading-8
                text-center
                md:text-left
                bg-gradient-to-r
                from-[#1f1f1f]
                via-[#292929]
                to-[#1f1f1f]
                rounded-2xl
                p-5
                sm:p-6
                lg:p-8
                shadow-lg
                shadow-black/40
                transition
                duration-300
                hover:scale-[1.02]
                hover:shadow-2xl
              "
              >
                I am a BSc (Hons) Software Engineering student with experience
                in building frontend and full-stack academic projects. I have
                worked with React for frontend development and ASP.NET for
                backend APIs, along with basic database integration. I enjoy
                learning new technologies, improving my practical skills, and
                collaborating in team environments. I am currently seeking
                internship opportunities to gain real-world industry experience.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mindset Cards */}
        <div
          className="
          mt-14
          sm:mt-16
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          max-w-5xl
          mx-auto
        "
        >
          {/* Nature */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="
            bg-[#252525]
            p-6
            rounded-xl
            shadow-lg
            shadow-black/40
            transition
            duration-300
            hover:-translate-y-2
            hover:shadow-2xl
            hover:shadow-green-300/20
          "
          >
            <h3 className="text-green-500 text-lg font-bold mb-3">
              🏔️ Nature Lover
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-6">
              Finding peace in trees, hills, mountains, and rivers.
            </p>
          </motion.div>

          {/* Traveller */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="
            bg-[#252525]
            p-6
            rounded-xl
            shadow-lg
            shadow-black/40
            transition
            duration-300
            hover:-translate-y-2
            hover:shadow-2xl
            hover:shadow-green-300/20
          "
          >
            <h3 className="text-green-500 text-lg font-bold mb-3">
              🚶 Traveller Mindset
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-6">
              Always exploring, learning, and growing.
            </p>
          </motion.div>

          {/* Calm Builder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="
            bg-[#252525]
            p-6
            rounded-xl
            shadow-lg
            shadow-black/40
            transition
            duration-300
            hover:-translate-y-2
            hover:shadow-2xl
            hover:shadow-green-300/20
            sm:col-span-2
            lg:col-span-1
          "
          >
            <h3 className="text-green-500 text-lg font-bold mb-3">
              🎯 Calm Builder
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-6">
              Creating with focus, patience, and attention to detail.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
