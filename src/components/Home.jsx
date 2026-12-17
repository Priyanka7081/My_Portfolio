import profile from "../../public/Priya.jpg";
import { ReactTyped } from "react-typed";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaArrowRight, FaFileAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiWebrtc,
} from "react-icons/si";

const Home = () => {
  return (
    <section
      id="Home"
      className="relative min-h-screen overflow-hidden flex items-center
      bg-gradient-to-br from-[#020617] via-[#020617] to-[#030014] text-white pt-28 pb-20"
    >
      {/* ===== Glow Effect ===== */}
      <div
        className="absolute w-[500px] h-[500px] 
        bg-emerald-500/15 blur-[130px] top-1/2 left-1/3 
        -translate-x-1/2 -translate-y-1/2"
      ></div>
      <div
        className="absolute w-[400px] h-[400px] 
        bg-sky-500/15 blur-[130px] top-1/3 right-1/4"
      ></div>

      {/* ===== Grid Background ===== */}
      <div
        className="absolute inset-0 
        bg-[linear-gradient(#0ea5e914_1px,transparent_1px),
        linear-gradient(90deg,#0ea5e914_1px,transparent_1px)] 
        bg-[size:60px_60px]"
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 w-full">
        {/* ===== LEFT CONTENT ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 space-y-6"
        >
          {/* Welcome Badge */}
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
            bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 
            text-xs font-medium tracking-wide uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Welcome To My Portfolio
          </span>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-white">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Priyanka Kumari
              </span>
            </h1>

            {/* Typing Subtitle */}
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-200 flex items-center gap-2 flex-wrap">
              <span>I&apos;m a</span>
              <span className="text-emerald-400">
                <ReactTyped
                  strings={[
                    "Full Stack Developer (MERN)",
                    "Real-Time Web Engineer",
                    "React.js & Node.js Developer",
                  ]}
                  typeSpeed={55}
                  backSpeed={40}
                  backDelay={1200}
                  loop
                />
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-gray-300 leading-relaxed max-w-xl">
            Full Stack Developer and Computer Science graduate (B.Tech, 2026) with
            1+ year of hands-on experience across full stack, frontend, game
            development, and MERN internships. Skilled in React.js, Next.js,
            Node.js, Express.js, MongoDB, Tailwind CSS, and real-time features
            using Socket.io &amp; WebRTC — including a live collaborative code
            editor and production lead management platform.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap gap-4 pt-1">
            <Link
              to="Projects"
              smooth
              duration={500}
              offset={-70}
              className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-xl 
              font-semibold text-slate-950 bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 
              hover:brightness-110 hover:scale-[1.02] transition duration-300 
              shadow-[0_0_25px_rgba(34,197,94,0.35)]"
            >
              View Projects <FaArrowRight className="text-sm" />
            </Link>

            <a
              href="/my-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl 
              font-medium text-white bg-white/10 hover:bg-white/15 
              border border-white/15 backdrop-blur-md transition duration-300"
            >
              <FaFileAlt className="text-emerald-400 text-sm" /> Download Resume
            </a>
          </div>

          {/* ===== Social + Tech Icons ===== */}
          <div className="flex gap-14 flex-wrap pt-2">
            {/* Social */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold mb-3 text-gray-400">
                Available on
              </h4>
              <div className="flex gap-4 text-2xl text-gray-300">
                <a
                  href="https://www.linkedin.com/in/priyanka-fullstack-developer/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="hover:text-sky-400 hover:scale-110 transition" />
                </a>

                <a
                  href="https://github.com/Priyanka7081"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub className="hover:text-white hover:scale-110 transition" />
                </a>
              </div>
            </div>

            {/* Tech Stack Icons */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold mb-3 text-gray-400">
                Core Stack
              </h4>
              <div className="flex gap-4 text-2xl flex-wrap">
                <SiJavascript className="text-yellow-400" title="JavaScript (ES6+)" />
                <SiReact className="text-cyan-400" title="React.js" />
                <SiNextdotjs className="text-white" title="Next.js" />
                <SiNodedotjs className="text-green-500" title="Node.js" />
                <SiExpress className="text-gray-300" title="Express.js" />
                <SiMongodb className="text-green-500" title="MongoDB" />
                <SiSocketdotio className="text-white" title="Socket.io" />
                <SiWebrtc className="text-emerald-400" title="WebRTC" />
              </div>
            </div>
          </div>

          {/* ===== Key Skills ===== */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold mb-3 text-gray-400">
              Key Skills
            </h4>

            <div className="flex flex-wrap gap-2.5">
              {[
                "JavaScript (ES6+)",
                "Java",
                "React.js",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "MySQL",
                "Socket.io",
                "WebRTC",
                "REST APIs",
                "JWT Auth",
                "Tailwind CSS",
                "AWS S3",
                "Git & GitHub",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-lg 
                  border border-white/10 text-xs font-medium text-gray-200 
                  hover:border-emerald-400/40 hover:bg-white/10 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ===== RIGHT IMAGE ===== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="md:w-1/2 flex justify-center"
        >
          <div className="relative group w-72 sm:w-80 md:w-[360px]">
            {/* Soft ambient halo harmonizing the light studio background with dark theme */}
            <div
              className="absolute -inset-4 rounded-[36px] 
              bg-gradient-to-tr from-sky-500/30 via-emerald-400/25 to-cyan-300/20 
              blur-2xl opacity-80 group-hover:opacity-100 transition duration-500"
            ></div>

            {/* Outer gradient bezel matching unified accent palette */}
            <div
              className="relative p-[2px] rounded-[30px] 
              bg-gradient-to-br from-sky-400/80 via-emerald-400/80 to-cyan-300/70 
              shadow-[0_25px_70px_-15px_rgba(34,197,94,0.35)]"
            >
              {/* Dark glass inner frame */}
              <div className="relative rounded-[28px] bg-[#020617]/90 p-2 backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[22px] aspect-[4/5]">
                  <img
                    src={profile}
                    alt="Priyanka Kumari"
                    className="w-full h-full object-cover object-[50%_15%] 
                    brightness-[0.98] contrast-[1.04] saturate-[1.03]
                    group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />

                  {/* Subtle bottom gradient & inner glass rim for seamless dark integration */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[22px]
                    bg-gradient-to-t from-[#020617]/85 via-[#020617]/10 to-transparent
                    ring-1 ring-inset ring-white/15"
                  ></div>

                  {/* Minimal glass identity badge */}
                  <div
                    className="absolute bottom-3.5 left-3.5 right-3.5 
                    bg-[#020617]/70 backdrop-blur-md border border-white/15 
                    rounded-2xl px-4 py-2.5 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">
                        Priyanka Kumari
                      </p>
                      <p className="text-xs text-emerald-400 font-medium">
                        Full Stack Developer
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-200 bg-white/10 border border-white/10 px-2.5 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      Open to Work
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
