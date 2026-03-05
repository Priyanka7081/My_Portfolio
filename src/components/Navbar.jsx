import React, { useState } from "react";
import logo from "../../public/Priya.jpg";
import { IoMenuOutline, IoClose } from "react-icons/io5";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const navItems = ["Home", "About", "Projects", "Experience", "Contact"];

  return (
    <>
      {/* ===== Navbar ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 
        backdrop-blur-xl bg-black/40 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex justify-between items-center">

          {/* ===== Logo ===== */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <img
              src={logo}
              alt="logo"
              className="h-10 w-10 rounded-full object-cover border border-white/20"
            />

            <div>
              <h1
                className="font-bold text-lg leading-none 
                bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
                bg-clip-text text-transparent"
              >
                Priyanka Kumari
              </h1>

              <p className="text-xs text-gray-400">
                Full Stack Developer
              </p>
            </div>
          </div>

          {/* ===== Desktop Menu ===== */}
          <ul className="hidden md:flex space-x-8 font-medium text-gray-300">

            {navItems.map((item) => (
              <li key={item} className="cursor-pointer">

                <Link
                  to={item}
                  smooth
                  duration={500}
                  offset={-70}
                  spy
                  activeClass="text-green-400"
                  className="hover:text-green-400 transition duration-200"
                >
                  {item}
                </Link>

              </li>
            ))}

          </ul>

          {/* ===== Mobile Menu Button ===== */}
          <button
            onClick={() => setMenu(true)}
            className="md:hidden text-3xl text-white"
          >
            <IoMenuOutline />
          </button>

        </div>
      </nav>

      {/* ===== Mobile Overlay ===== */}
      {menu && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setMenu(false)}
        />
      )}

      {/* ===== Mobile Drawer ===== */}
      <div
        className={`fixed top-0 right-0 h-full w-[260px] 
        bg-black/90 backdrop-blur-xl z-50 shadow-xl 
        transform transition-transform duration-300 md:hidden 
        ${menu ? "translate-x-0" : "translate-x-full"}`}
      >

        {/* Close Button */}
        <div className="flex justify-end p-4">
          <IoClose
            size={30}
            className="cursor-pointer text-white"
            onClick={() => setMenu(false)}
          />
        </div>

        {/* Menu Links */}
        <ul className="flex flex-col space-y-6 px-8 mt-6 text-lg font-semibold text-gray-200">

          {navItems.map((item) => (
            <li key={item}>
              <Link
                to={item}
                smooth
                duration={500}
                offset={-70}
                onClick={() => setMenu(false)}
                className="block hover:text-green-400 transition"
              >
                {item}
              </Link>
            </li>
          ))}

        </ul>

      </div>
    </>
  );
};

export default Navbar;
