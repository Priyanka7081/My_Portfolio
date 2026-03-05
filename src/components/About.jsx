
import React from "react";

const About = () => {
  return (
    <section
      id="About"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#020617] to-[#030014] 
      text-white py-20"
    >

      {/* ===== Glow Effect ===== */}
      <div className="absolute w-[500px] h-[500px] 
      bg-green-500/20 blur-[120px] top-1/2 left-1/2 
      -translate-x-1/2 -translate-y-1/2"></div>

      {/* ===== Grid Background ===== */}
      <div className="absolute inset-0 
      bg-[linear-gradient(#0ea5e91a_1px,transparent_1px),
      linear-gradient(90deg,#0ea5e91a_1px,transparent_1px)] 
      bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        {/* ===== Title ===== */}
        {/* <h1 className="text-4xl font-bold mb-10 text-center">
          About <span className="text-green-400">Me</span>
        </h1> */}
        <h1 className="text-4xl font-bold mb-10 text-center">
  About{" "}
  <span
    className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent"
  >
    Me
  </span>
</h1>


        {/* ===== Intro ===== */}
        <p className="text-gray-300 leading-relaxed text-center max-w-3xl mx-auto mb-16">
          I am a B.Tech graduate in Computer Science & Engineering with a strong passion
          for Full Stack Web Development. Skilled in building scalable and
          user-friendly web applications using the MERN stack and modern web
          technologies. I enjoy solving real-world problems through clean,
          efficient code and continuously learning new tools like Docker and
          Kubernetes to grow as a developer.
        </p>

        {/* ===== Sections Grid ===== */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* ===== Education ===== */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 
          border border-white/10 hover:bg-white/20 transition">
            <h2 className="text-xl font-semibold text-green-400 mb-4">
              🎓 <span className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent"> Education</span>
            </h2>
            {/* <p className="text-gray-300">
              Bachelor of Technology (B.Tech) in Information Technology.
              Built a strong foundation in programming, data structures,
              software development, and web technologies.
            </p> */}
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>
  Bachelor of Technology (B.Tech) in Computer Science & Engineering from 
  Dr. A.P.J. Abdul Kalam Technical University, Lucknow. 
  Developed a strong foundation in programming, data structures, 
  software engineering, and modern web technologies.

              </li>
</ul>

          </div>

          {/* ===== Skills ===== */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 
          border border-white/10 hover:bg-white/20 transition">
            <h2 className="text-xl font-semibold text-green-400 mb-4">
              💻 <span  className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent" > Skills & Expertise </span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>MERN Stack Development (MongoDB, Express, React, Node)</li>
              <li>RESTful API Design & Implementation</li>
              <li>Responsive UI Development with React.js</li>
              <li>MongoDB & SQL Database Management</li>
              <li>Version Control using Git & GitHub</li>
            </ul>
          </div>

          {/* ===== Professional Experience ===== */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold text-green-400 mb-6">
              🧑‍💼 <span   className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent"> Professional Experience </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              {/* ===== Company 1 ===== */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 
              border border-white/10 hover:bg-white/20 transition">

                <h3 className="font-bold text-lg">
                <span   className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent" >  Full Stack Web Developer Intern </span>
                </h3>

                <p className="text-green-400 font-medium">
                  Wayspire,Banglore
                </p>

                <p className="text-sm text-gray-400 mb-3">
                  April 2024 — june 2024
                </p>

                <a
                  href="https://wayspire.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mb-4 text-sm text-blue-400 hover:underline"
                >
                  🌐 Visit Company Website
                </a>

                <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm">
                  <li>Completed a 60-days MERN stack internship</li>
                  <li>Developed full stack web applications</li>
                  <li>Built responsive interfaces using React.js</li>
                  <li>Created backend APIs with Node.js & Express</li>
                  <li>Worked with MongoDB for database management</li>
                  <li>Collaborated using Git and Agile methodologies</li>
                </ul>

              </div>

            

            </div>
          </div>

          {/* ===== Achievements ===== */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 
          border border-white/10 md:col-span-2 hover:bg-white/20 transition">

            <h2 className="text-xl font-semibold text-green-400 mb-4">
              🏆 <span   className="bg-gradient-to-r from-[#1d4ed8] via-[#22c55e] to-[#facc15] 
    bg-clip-text text-transparent"> Achievements & Highlights </span>
            </h2>

            <ul className="list-disc pl-5 space-y-2 text-gray-300">

              <li>
                Solved <span className="font-semibold">150+ problems</span> on LeetCode
              </li>

              <li>
                Built <span className="font-semibold">7+ Frontend Projects</span>
              </li>

              <li>
                Developed <span className="font-semibold">3+ Full Stack Projects</span>
              </li>

              <li>Full Stack Web Development Certification — Wayspire</li>

              <li>
                Achieved <span className="font-semibold">3⭐ Java Rating</span> on HackerRank
              </li>

              

            </ul>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
