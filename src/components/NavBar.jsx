import React, { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav
        className="
          fixed top-0 left-1 right-1
          z-[9999]
          flex items-center justify-between
          px-8 py-4
          bg-black/20
          backdrop-blur-xl
          border-b border-white/20
          text-white
        "
      >
        {/* Logo */}
        <motion.h2
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl font-light text-white"
        >
          املاک
          <span className="font-bold text-sky-600 text-2xl">
            آسمان
            <span className="block -mt-10 mr-20 opacity-80 ">☁</span>
          </span>
        </motion.h2>

        {/* deskTopMenu */}
        <motion.ul className="hidden sm:flex gap-5 font-medium text-sky-100">
          <motion.li
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <NavLink
              to="/Home"
              className="text-sky-400 
                transition delay-150 duration-300 ease-in-out 
                hover:-translate-y-1 hover:scale-110"
            >
              خانه
            </NavLink>
          </motion.li>
          <motion.li
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
          >
            <NavLink
              to="/Cards"
              className="hover:text-sky-400 
                transition delay-150 duration-300 ease-in-out
                 hover:-translate-y-1 hover:scale-110"
            >
              گالری
            </NavLink>
          </motion.li>

          <motion.li
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2, delay: 0.8 }}
          >
            <NavLink
              to="/ContactUs"
              className="hover:text-sky-400
                transition delay-150 duration-300 ease-in-out 
                hover:-translate-y-1 hover:scale-110 "
            >
              تماس با ما{" "}
            </NavLink>
          </motion.li>

          <motion.li
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2, delay: 1 }}
          >
            <NavLink
              to="/AboutUs"
              className="hover:text-sky-400
                transition delay-150 duration-300 
                ease-in-out hover:-translate-y-1 hover:scale-110"
            >
              درباره ما{" "}
            </NavLink>
          </motion.li>
        </motion.ul>

        {/* hamburger Menu*/}
        <div
          className="block sm:hidden cursor-pointer z-[10000]"
          onClick={toggleMenu}
        >
          <span
            className={`block bg-white my-1 rounded-sm 
              transition-all duration-300 ease-out h-1 w-6
    ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`block bg-white my-1 
              rounded-sm transition-all duration-300 ease-out h-1 w-6
    ${isMenuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block bg-white my-1 
              rounded-sm transition-all duration-300 ease-out h-1 w-6
    ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </div>
      </nav>
      {/* mobileMenu */}
      <motion.ul
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className={`nav-menu fixed inset-0
           z-50 flex flex-col items-center
            justify-center 
           backdrop-blur-xl 
           text-white
          transition-transform duration-500 ease-in-out 
          ${isMenuOpen ? "translate-y-0" : "-translate-y-full"}
          sm:hidden 
        `}
      >
        <li className="my-4">
          <NavLink
            to="/Home"
            className="text-sky-400
             text-2xl hover:transition
              delay-150 duration-300 
              ease-in-out hover:-translate-y-1
               hover:scale-110"
            onClick={toggleMenu}
          >
            خانه
          </NavLink>
        </li>
        <li className="my-4">
          <NavLink
            to="/Cards"
            className="text-xl  hover:text-sky-400 transition delay-150 
            duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
            onClick={toggleMenu}
          >
            گالری
          </NavLink>
        </li>
        <li className="my-4">
          <NavLink
            to="/ContactUs"
            className="text-xl hover:text-sky-400 
            transition delay-150 duration-300 ease-in-out 
            hover:-translate-y-1 hover:scale-110"
            onClick={toggleMenu}
          >
            تماس با ما{" "}
          </NavLink>
        </li>
        <li className="my-4">
          <NavLink
            to="/AboutUs"
            className="text-xl hover:text-sky-400
             transition delay-150 duration-300 ease-in-out 
             hover:-translate-y-1 hover:scale-110"
            onClick={toggleMenu}
          >
            درباره ما{" "}
          </NavLink>
        </li>
      </motion.ul>
    </>
  );
}
