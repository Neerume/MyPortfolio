import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets.js";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-24 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"
    >
      <div
        className="
        container
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-12
        lg:gap-16
      "
      >
        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1
            className="
            text-3xl
            sm:text-4xl
            lg:text-6xl
            font-bold
            mb-4
            leading-tight
          "
          >
            Hi, I'm <span className="text-blue-400">Neera Khatri</span>
          </h1>

          <h2
            className="
            text-xl
            sm:text-2xl
            lg:text-4xl
            font-semibold
            mb-6
            leading-snug
          "
          >
            BSc (Hons) Software Engineering Student
          </h2>

          <p
            className="
            text-base
            sm:text-lg
            text-gray-300
            leading-7
            max-w-2xl
            mx-auto
            md:mx-0
          "
          >
            Motivated software engineering student with hands-on experience in
            frontend and full-stack academic projects. I enjoy building clean,
            responsive interfaces and learning new technologies through real
            projects.
          </p>

          {/* BUTTONS */}
          <div
            className="
            flex
            flex-col
            sm:flex-row
            justify-center
            md:justify-start
            items-center
            gap-4
            mt-8
          "
          >
            <a
              href="#projects"
              className="
              bg-blue-400
              rounded-lg
              font-medium
              px-6
              py-3
              hover:bg-green-700
              transition
              duration-300
              w-full
              sm:w-auto
              text-center
            "
            >
              View Work
            </a>

            <a
              href="#contact"
              className="
              border-blue-400
              border-2
              rounded-lg
              font-medium
              px-6
              py-3
              hover:bg-green-700
              transition
              duration-300
              w-full
              sm:w-auto
              text-center
            "
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="
          w-full
          md:w-1/2
          flex
          justify-center
          items-center
        "
        >
          <div
            className="
            relative
            w-52
            h-52
            sm:w-64
            sm:h-64
            lg:w-80
            lg:h-80
          "
          >
            {/* Glow/background circle */}
            <div
              className="
              absolute
              inset-0
              rounded-full
              bg-gradient-to-r
              from-blue-400
              to-green-400
              opacity-70
              blur-sm
            "
            ></div>

            {/* Profile image */}
            <motion.img
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="
              relative
              rounded-full
              w-full
              h-full
              object-cover
              z-10
              border-4
              border-gray-700
            "
              src={assets.profileImg}
              alt="Neera Khatri profile"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
