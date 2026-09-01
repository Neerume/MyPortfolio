import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#1a1a1a]/90 backdrop-blur-sm shadow-lg">
      {/* NAVBAR CONTAINER */}
      <div
        className="
        container
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-5
        flex
        justify-between
        items-center
      "
      >
        {/* LOGO */}
        <div>
          <a href="#home" className="text-2xl sm:text-3xl font-bold text-white">
            Neera <span className="text-blue-400">Khatri</span>
          </a>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          <a
            href="#home"
            className="relative text-white transition duration-300 hover:text-purple-400 group"
          >
            Home
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#about"
            className="relative text-white transition duration-300 hover:text-purple-400 group"
          >
            About
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#skills"
            className="relative text-white transition duration-300 hover:text-purple-400 group"
          >
            Skills
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#projects"
            className="relative text-white transition duration-300 hover:text-purple-400 group"
          >
            Projects
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#contact"
            className="relative text-white transition duration-300 hover:text-purple-400 group"
          >
            Contact
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="md:hidden text-white text-2xl p-2"
          aria-label="Toggle menu"
        >
          {showMenu ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {showMenu && (
        <div
          className="
          md:hidden
          bg-[#1f1f1f]
          border-t
          border-gray-700
          px-6
          py-8
          shadow-xl
        "
        >
          <div className="flex flex-col items-center gap-6">
            <a
              href="#home"
              onClick={closeMenu}
              className="text-white text-lg hover:text-blue-400 transition duration-300"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="text-white text-lg hover:text-blue-400 transition duration-300"
            >
              About
            </a>

            <a
              href="#skills"
              onClick={closeMenu}
              className="text-white text-lg hover:text-blue-400 transition duration-300"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={closeMenu}
              className="text-white text-lg hover:text-blue-400 transition duration-300"
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="text-white text-lg hover:text-blue-400 transition duration-300"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
