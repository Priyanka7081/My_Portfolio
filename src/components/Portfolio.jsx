import { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaLayerGroup, FaLaptopCode } from "react-icons/fa";

function PortFolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const cardItem = [
    {
      id: 3,
      name: "CodeView — Real-Time Collaborative Code Editor",
      category: "Full Stack",
      highlight: "Socket.io sync, WebRTC video calling & AI assistant",
      description:
        "Built and deployed a real-time collaborative code editor (Dec 2025 – Jan 2026) using the MERN stack and Socket.io with shared rooms, WebRTC peer-to-peer video calling for interviews, multi-language syntax highlighting, and an AI assistant to debug & explain code.",
      techStack: ["React.js", "Node.js", "MongoDB", "Socket.io", "WebRTC", "AI"],
      link: "",
      demo: "https://code-view.in",
      featured: true,
      accent: "from-sky-500/25 via-emerald-500/20 to-cyan-500/20",
    },
    {
      id: 9,
      name: "RC Services — Website & Lead Management Dashboard",
      category: "Full Stack",
      highlight: "Role-based access, pipeline tracking, search & filters",
      description:
        "End-to-end production company website and Lead Management Dashboard built with React.js, Node.js/Express.js REST APIs, and MongoDB to capture, assign, and track sales leads.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "RBAC"],
      link: "",
      demo: "https://rcservices.co.in",
      featured: true,
      accent: "from-emerald-500/25 via-sky-500/20 to-teal-500/20",
    },
    {
      id: 5,
      name: "PetWorld — Pet Adoption Website",
      category: "Full Stack",
      highlight: "JWT & Google login, search & adoption workflows",
      description:
        "Full-stack pet adoption platform (Feb 2025 – Apr 2025) featuring pet search, adoption request workflows, JWT & Google authentication, Express REST APIs, and a responsive React.js/Tailwind CSS UI.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
      link: "https://github.com/Priyanka7081/Pet_Adoption.git",
      demo: "https://pet-adoption-frontend-k8w2.onrender.com/",
      featured: true,
      accent: "from-cyan-500/25 via-emerald-500/15 to-sky-500/20",
    },
    {
      id: 1,
      name: "Food Ordering App",
      category: "Full Stack",
      highlight: "MERN cart flow, admin dashboard & Stripe checkout",
      description:
        "Full-stack food delivery web app built with MERN stack, cart, payments, admin dashboard and Stripe integration.",
      techStack: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://github.com/Priyanka7081/Food_Delivery_React.git",
      demo: "https://pihu-food-delivery.netlify.app/",
      featured: true,
      accent: "from-emerald-500/25 via-teal-500/15 to-sky-500/20",
    },
    {
      id: 0,
      name: "RudraStyles — Clothing Brand Website",
      category: "Frontend",
      highlight: "Responsive storefront UI & custom brand sections",
      description:
        "Developed a modern clothing brand e-commerce website with product showcase, responsive UI, custom design sections, and smooth navigation.",
      techStack: ["React.js", "Tailwind CSS", "JavaScript", "Vercel"],
      link: "",
      demo: "https://rudraStyles.vercel.app/",
      accent: "from-sky-500/25 via-blue-500/15 to-cyan-500/20",
    },
    {
      id: 2,
      name: "E-Learning Platform",
      category: "Full Stack",
      highlight: "Clerk auth, Stripe payments & admin CRUD panel",
      description:
        "MERN stack e-learning app with authentication, Stripe payments and admin CRUD panel.",
      techStack: ["React", "MongoDB", "Stripe", "Clerk"],
      link: "",
      demo: "",
      accent: "from-cyan-500/25 via-blue-500/15 to-emerald-500/20",
    },
    {
      id: 6,
      name: "Modexa — E-Commerce",
      category: "Full Stack",
      highlight: "JWT auth, shopping cart & Stripe payment flow",
      description:
        "Full-stack ecommerce platform with authentication, cart system and Stripe payment integration.",
      techStack: ["React", "Node", "MongoDB", "JWT", "Stripe"],
      link: "",
      demo: "",
      accent: "from-sky-500/25 via-indigo-500/15 to-emerald-500/20",
    },
    {
      id: 7,
      name: "FloraVision",
      category: "Frontend",
      highlight: "Botanical storefront UI with smooth animations",
      description:
        "Modern plant shop website with elegant UI and animations.",
      techStack: ["React", "Tailwind", "JavaScript"],
      link: "",
      demo: "https://floravision-pied.vercel.app/",
      accent: "from-emerald-500/25 via-green-500/15 to-cyan-500/20",
    },
    {
      id: 8,
      name: "MyShop",
      category: "Frontend",
      highlight: "Responsive product catalog & interactive cart UI",
      description:
        "Responsive e-commerce UI with product listing and cart system.",
      techStack: ["React", "Tailwind", "JavaScript"],
      link: "",
      demo: "https://my-shop-ten-mauve.vercel.app/",
      accent: "from-cyan-500/25 via-sky-500/15 to-emerald-500/20",
    },
  ];

  const categories = ["All", "Full Stack", "Frontend"];

  const filteredItems =
    activeFilter === "All"
      ? cardItem
      : cardItem.filter((item) => item.category === activeFilter);

  const openLink = (url) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <section
      id="Projects"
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
            My{" "}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>

          <p className="text-center text-gray-400 mb-8">
            Production web applications, real-time collaborative systems, and frontend builds
          </p>

          {/* ===== Filter Tabs ===== */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? cardItem.length
                  : cardItem.filter((item) => item.category === cat).length;
              const isActive = activeFilter === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 border ${
                    isActive
                      ? "bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 text-slate-950 border-transparent shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                      : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ===== Projects Grid ===== */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
              className="flex flex-col bg-white/[0.06] backdrop-blur-md 
              border border-white/10 rounded-2xl overflow-hidden 
              hover:border-emerald-400/40 hover:bg-white/[0.09] hover:-translate-y-1.5 
              transition duration-300 shadow-lg group"
            >
              {/* Stylized Browser Preview Header */}
              <div
                className={`relative h-28 px-4 py-3 bg-gradient-to-br ${item.accent} 
                border-b border-white/10 flex flex-col justify-between`}
              >
                {/* Top Window Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/40 border border-white/10 text-gray-200">
                      {item.category === "Full Stack" ? (
                        <FaLayerGroup className="text-emerald-400 text-[10px]" />
                      ) : (
                        <FaLaptopCode className="text-sky-400 text-[10px]" />
                      )}
                      {item.category}
                    </span>
                    {item.featured && (
                      <span className="bg-emerald-500/90 text-slate-950 font-semibold text-[11px] px-2.5 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Highlight Pill inside Preview */}
                <p className="text-xs text-gray-200/90 font-medium truncate bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5">
                  {item.highlight}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                {/* Title */}
                <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                  {item.name}
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-sm mt-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-white/5 border border-white/10 
                      text-gray-200 text-xs px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ===== Buttons ===== */}
                <div className="flex gap-3 mt-auto pt-6 flex-wrap">
                  {item.demo && (
                    <button
                      onClick={() => openLink(item.demo)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-950
                      bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300
                      hover:brightness-110 hover:scale-[1.02]
                      transition duration-300 shadow-lg"
                    >
                      Live Demo <FaExternalLinkAlt className="text-xs" />
                    </button>
                  )}

                  {item.link && (
                    <button
                      onClick={() => openLink(item.link)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white
                      bg-white/10 hover:bg-white/15 border border-white/15
                      hover:scale-[1.02] transition duration-300"
                    >
                      <FaGithub /> Source Code
                    </button>
                  )}

                  {!item.demo && !item.link && (
                    <span className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-gray-300 bg-white/5 border border-white/10">
                      Links Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PortFolio;
