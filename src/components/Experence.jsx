import { motion } from "framer-motion";
import {
  SiSocketdotio,
  SiWebrtc,
  SiJsonwebtokens,
  SiMysql,
  SiVercel,
  SiRender,
  SiNetlify,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

function Experience() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript (ES6+)", logo: "/javascript.png" },
        { name: "Java", logo: "/java.png" },
        { name: "SQL", logo: "/sql.png" },
        { name: "HTML5", logo: "/html.png" },
        { name: "CSS3", logo: "/css.jpg" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", logo: "/reactjs.png" },
        { name: "Next.js", logo: "/next.png" },
        { name: "Tailwind CSS", logo: "/Tailwind.png" },
        { name: "Bootstrap", logo: "/bootstrap.jpg" },
      ],
    },
    {
      title: "Backend & Real-Time",
      skills: [
        { name: "Node.js", logo: "/node.png" },
        { name: "Express.js", logo: "/express.png" },
        { name: "RESTful APIs", logo: "/rest-api.png" },
        { name: "Socket.io", Icon: SiSocketdotio, iconColor: "text-white" },
        { name: "WebRTC", Icon: SiWebrtc, iconColor: "text-emerald-400" },
        { name: "JWT Auth", Icon: SiJsonwebtokens, iconColor: "text-pink-400" },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", logo: "/mongodb.png" },
        { name: "MySQL", Icon: SiMysql, iconColor: "text-sky-400" },
      ],
    },
    {
      title: "Tools & Deployment",
      skills: [
        { name: "Git", logo: "/git.png" },
        { name: "GitHub", logo: "/github.png" },
        { name: "Postman", logo: "/Postman.png" },
        { name: "AWS S3 (Basics)", Icon: FaAws, iconColor: "text-amber-400" },
        { name: "Vercel", Icon: SiVercel, iconColor: "text-white" },
        { name: "Render", Icon: SiRender, iconColor: "text-emerald-400" },
        { name: "Netlify", Icon: SiNetlify, iconColor: "text-cyan-400" },
      ],
    },
  ];

  return (
    <section
      id="Experience"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#020617] to-[#030014] 
      text-white py-20"
    >
      {/* ===== Glow ===== */}
      <div
        className="absolute w-[500px] h-[500px] 
        bg-emerald-500/15 blur-[130px] top-1/2 left-1/2 
        -translate-x-1/2 -translate-y-1/2"
      ></div>

      {/* ===== Grid ===== */}
      <div
        className="absolute inset-0 
        bg-[linear-gradient(#0ea5e914_1px,transparent_1px),
        linear-gradient(90deg,#0ea5e914_1px,transparent_1px)] 
        bg-[size:60px_60px]"
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* ===== Title ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-4 text-center">
            Technical{" "}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              Skills
            </span>
          </h1>

          <p className="text-center text-gray-400 mb-16">
            Languages, frameworks, real-time tech, and deployment tools I work with
          </p>
        </motion.div>

        {/* ===== Categories ===== */}
        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <h2 className="text-xl font-semibold mb-5 flex items-center gap-3 text-white">
                <span className="w-2 h-6 rounded-full bg-gradient-to-b from-sky-400 to-emerald-400"></span>
                {category.title}
              </h2>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                {category.skills.map((skill) => {
                  const IconComponent = skill.Icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-4 
                      bg-white/[0.06] backdrop-blur-md 
                      border border-white/10 rounded-xl p-4
                      hover:border-emerald-400/40 hover:bg-white/[0.11] hover:-translate-y-1 
                      transition duration-300 shadow-lg"
                    >
                      {skill.logo ? (
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          className="w-10 h-10 object-contain rounded-md"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                          <IconComponent className={`text-2xl ${skill.iconColor}`} />
                        </div>
                      )}

                      <span className="font-medium text-gray-200 text-sm sm:text-base">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
