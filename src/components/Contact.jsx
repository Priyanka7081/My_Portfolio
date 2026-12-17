import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("https://getform.io/f/bvrejzeb", data);
      toast.success("Message sent successfully");
      reset();
    } catch (error) {
      toast.error("Something went wrong ❌");
    }
  };

  return (
    <section
      id="Contact"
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
            Contact{" "}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              Me
            </span>
          </h1>

          <p className="text-center text-gray-400 mb-16">
            Have a project or opportunity? Let’s connect.
          </p>
        </motion.div>

        {/* ===== Content ===== */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* ===== LEFT SIDE ===== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-white">
              Get in{" "}
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>

            <p className="text-gray-300">
              I’m open to internships, full-time roles,
              and collaboration on exciting projects.
            </p>

            <div className="space-y-3 text-gray-300">
              <p>
                📧 Email:{" "}
                <a
                  href="mailto:priyankau7081@gmail.com"
                  className="text-emerald-400 hover:underline"
                >
                  priyankau7081@gmail.com
                </a>
              </p>

              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+917081550355"
                  className="text-emerald-400 hover:underline"
                >
                  +91 7081550355
                </a>
              </p>

              <p>📍 Location: Noida, Uttar Pradesh, India</p>

              <p>
                💼 LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com/in/priyanka-fullstack-developer?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  LinkedIn
                </a>
              </p>

              <p>
                🐙 GitHub:{" "}
                <a
                  href="https://github.com/Priyanka7081"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  github.com/Priyanka7081
                </a>
              </p>
            </div>

            {/* Resume Button */}
            <a
              href="/my-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 px-6 py-3 rounded-xl font-semibold text-slate-950
              bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300
              hover:brightness-110 hover:scale-[1.02]
              transition duration-300 shadow-[0_0_25px_rgba(34,197,94,0.3)]"
            >
              📄 Download Resume
            </a>
          </motion.div>

          {/* ===== RIGHT SIDE — FORM ===== */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bg-white/[0.06] backdrop-blur-md 
            border border-white/10 rounded-2xl p-8 space-y-5 shadow-lg"
          >
            <h2
              className="text-xl font-semibold
              bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300
              bg-clip-text text-transparent"
            >
              Send a Message
            </h2>

            {/* Name */}
            <div>
              <input
                {...register("name", { required: true })}
                type="text"
                placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 
                rounded-xl px-4 py-3 text-white 
                placeholder-gray-400 
                focus:outline-none focus:ring-2 focus:ring-emerald-400/70"
              />
              {errors.name && (
                <p className="text-rose-400 text-sm mt-1">
                  Name is required
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                {...register("email", {
                  required: true,
                  pattern: /^\S+@\S+$/i,
                })}
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 
                rounded-xl px-4 py-3 text-white 
                placeholder-gray-400 
                focus:outline-none focus:ring-2 focus:ring-emerald-400/70"
              />
              {errors.email && (
                <p className="text-rose-400 text-sm mt-1">
                  Valid email is required
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                {...register("message", { required: true })}
                rows="5"
                placeholder="Your Message"
                className="w-full bg-white/5 border border-white/10 
                rounded-xl px-4 py-3 text-white 
                placeholder-gray-400 
                focus:outline-none focus:ring-2 focus:ring-emerald-400/70"
              />
              {errors.message && (
                <p className="text-rose-400 text-sm mt-1">
                  Message is required
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl font-semibold text-slate-950
              bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-300
              hover:brightness-110 hover:scale-[1.02]
              disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
              transition duration-300
              shadow-[0_0_25px_rgba(34,197,94,0.35)]"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
