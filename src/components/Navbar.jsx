import { useState } from "react";
import logo from "../../public/Priya.jpg";
import { IoMenuOutline, IoClose } from "react-icons/io5";
import { Link } from "react-scroll";
import { motion, useScroll, useSpring } from "framer-motion";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = ["Home", "About", "Projects", "Experience", "Contact"];

  return (
    <>
      {/* ===== Navbar ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 
        backdrop-blur-xl bg-[#020617]/75 border-b border-white/10"
      >
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300"
        />

        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex justify-between items-center">
          {/* ===== Logo ===== */}
          <Link
            to="Home"
            smooth
            duration={500}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <img
              src={logo}
              alt="Priyanka Kumari"
              className="h-10 w-10 rounded-full object-cover object-[50%_15%] ring-2 ring-emerald-400/50 border border-white/20 shadow-[0_0_12px_rgba(34,197,94,0.3)] group-hover:ring-sky-400/70 transition"
            />

            <div>
              <h1
                className="font-bold text-lg leading-none 
                bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 
                bg-clip-text text-transparent"
              >
                Priyanka Kumari
              </h1>

              <p className="text-xs text-gray-400 mt-0.5">
                Full Stack Developer
              </p>
            </div>
          </Link>

          {/* ===== Desktop Menu ===== */}
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            {navItems.map((item) => (
              <li key={item} className="cursor-pointer">
                <Link
                  to={item}
                  smooth
                  duration={500}
                  offset={-70}
                  spy
                  activeClass="text-emerald-400 font-semibold"
                  className="hover:text-emerald-400 transition duration-200 py-1"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          {/* ===== Mobile Menu Button ===== */}
          <button
            onClick={() => setMenu(true)}
            aria-label="Open navigation menu"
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
        bg-[#020617]/95 backdrop-blur-xl border-l border-white/10 z-50 shadow-xl 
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
                className="block hover:text-emerald-400 transition"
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
