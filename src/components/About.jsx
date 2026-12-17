import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5 },
};

const experiences = [
  {
    role: "Full Stack Developer",
    company: "RC Services",
    location: "Noida Sector 62, Uttar Pradesh",
    duration: "Sep 2026 — Present",
    website: "https://rcservices.co.in",
    websiteLabel: "🌐 rcservices.co.in",
    current: true,
    bullets: [
      "Own end-to-end development of the company website, from requirements and UI design to deployment and maintenance.",
      "Built a Lead Management Dashboard to capture, track, assign, and follow up on leads in one unified sales pipeline view.",
      "Developed responsive React.js frontends and Node.js/Express.js REST APIs with MongoDB, authentication, and role-based access.",
      "Added lead status tracking, search, and filters so the team can prioritize follow-ups and track conversions.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Tech5tecknology Pvt Ltd",
    location: "Noida, Uttar Pradesh (Remote)",
    duration: "Sep 2025 — Jul 2026",
    bullets: [
      "Developed responsive, cross-browser web applications using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS/Bootstrap.",
      "Integrated REST APIs into React interfaces and collaborated remotely with designers and backend developers to deliver features on schedule.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Trayistats AI Technology Pvt Ltd",
    location: "Game Development Internship",
    duration: "Jun 2025 — Aug 2025",
    bullets: [
      "Implemented gameplay features and debugged existing game logic in a cross-functional team, improving stability and player experience.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Wayspire",
    location: "Bangalore (Remote)",
    duration: "Apr 2024 — Jun 2024",
    website: "https://wayspire.in/",
    websiteLabel: "🌐 wayspire.in",
    bullets: [
      "Completed a 2-month MERN stack internship building full-stack applications with React, Node.js, Express.js, and MongoDB.",
    ],
  },
];

const About = () => {
  return (
    <section
      id="About"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#020617] to-[#030014] 
      text-white py-20"
    >
      {/* ===== Glow Effect ===== */}
      <div
        className="absolute w-[500px] h-[500px] 
        bg-emerald-500/15 blur-[130px] top-1/2 left-1/2 
        -translate-x-1/2 -translate-y-1/2"
      ></div>

      {/* ===== Grid Background ===== */}
      <div
        className="absolute inset-0 
        bg-[linear-gradient(#0ea5e914_1px,transparent_1px),
        linear-gradient(90deg,#0ea5e914_1px,transparent_1px)] 
        bg-[size:60px_60px]"
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* ===== Title ===== */}
        <motion.div {...fadeUp}>
          <h1 className="text-4xl font-bold mb-6 text-center">
            About{" "}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              Me
            </span>
          </h1>

          {/* ===== Intro ===== */}
          <p className="text-gray-300 leading-relaxed text-center max-w-3xl mx-auto mb-16">
            Full Stack Developer and Computer Science graduate (B.Tech, 2026) with
            1+ year of hands-on experience across frontend development, game
            development, and MERN stack engineering. Skilled in building
            responsive, API-driven web applications with React.js, Next.js,
            Node.js, Express.js, MongoDB, and real-time features using Socket.io
            and WebRTC.
          </p>
        </motion.div>

        {/* ===== Sections Grid ===== */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* ===== Education ===== */}
          <motion.div
            {...fadeUp}
            className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 
            border border-white/10 hover:border-emerald-400/35 hover:bg-white/[0.09] transition"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span>🎓</span>
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-emerald-400/60 pl-4">
                <h3 className="font-semibold text-white">
                  B.Tech in Computer Science &amp; Engineering
                </h3>
                <p className="text-sm text-emerald-400">
                  Greater Noida Institute of Technology, Greater Noida, India
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Jun 2023 — Jun 2026</p>
              </div>

              <div className="border-l-2 border-sky-400/60 pl-4">
                <h3 className="font-semibold text-white">
                  Diploma in Information Technology
                </h3>
                <p className="text-sm text-sky-400">
                  Govt Girls Polytechnic, Gorakhpur, India
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Jun 2020 — Jun 2023</p>
              </div>
            </div>
          </motion.div>

          {/* ===== Skills & Expertise ===== */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 
            border border-white/10 hover:border-emerald-400/35 hover:bg-white/[0.09] transition"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span>💻</span>
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Core Expertise
              </span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm sm:text-base">
              <li>Full Stack MERN &amp; Next.js Web Application Development</li>
              <li>Real-Time Communication with Socket.io, WebSockets &amp; WebRTC</li>
              <li>RESTful API Design, JWT Auth &amp; Role-Based Access Control</li>
              <li>Database Modeling in MongoDB &amp; MySQL</li>
              <li>Cloud &amp; Deployment: AWS S3 (Basics), Vercel, Render, Netlify</li>
            </ul>
          </motion.div>

          {/* ===== Work Experience ===== */}
          <motion.div {...fadeUp} className="md:col-span-2">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span>🧑‍💼</span>
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 
                  border border-white/10 hover:border-emerald-400/35 hover:bg-white/[0.09] transition flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h3 className="font-bold text-lg text-white">
                        {exp.role}
                      </h3>
                      <p className="text-emerald-400 font-medium text-sm mt-0.5">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    {exp.current && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 mt-1 mb-3">
                    {exp.duration}
                  </p>

                  {exp.website && (
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mb-3 text-sm text-sky-400 hover:underline w-fit"
                    >
                      {exp.websiteLabel}
                    </a>
                  )}

                  <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ===== Certifications ===== */}
          <motion.div
            {...fadeUp}
            className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 
            border border-white/10 hover:border-emerald-400/35 hover:bg-white/[0.09] transition"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span>📜</span>
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Certifications
              </span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>
                <span className="font-semibold text-white">AWS S3 Basics</span> — Coursera
              </li>
              <li>
                <span className="font-semibold text-white">Full Stack Development Certificate</span> — Wayspire (2024)
              </li>
            </ul>
          </motion.div>

          {/* ===== Achievements ===== */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 
            border border-white/10 hover:border-emerald-400/35 hover:bg-white/[0.09] transition"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span>🏆</span>
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Achievements &amp; Highlights
              </span>
            </h2>

            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>
                Shipped live production apps including{" "}
                <span className="font-semibold text-white">code-view.in</span> &amp;{" "}
                <span className="font-semibold text-white">rcservices.co.in</span>
              </li>
              <li>
                Solved <span className="font-semibold text-white">150+ problems</span> on LeetCode
              </li>
              <li>
                Achieved <span className="font-semibold text-white">3⭐ Java Rating</span> on HackerRank
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
