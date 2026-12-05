
import { Link } from "react-router-dom";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import ScrollReveal from "../common/ScrollReveal";

const projects = [
  {
    title: "Construction Company Website",
    category: "Business Website",
    image: "/images/projects/construction.jpg",
    description:
      "A modern and responsive website designed for a construction business.",
    liveUrl: "",
    githubUrl: "",
  },

  {
    title: "Employee Management System",
    category: "MERN Stack",
    image: "/images/projects/employee-management.jpg",
    description:
      "A full-stack management system for managing employees and business operations.",
    liveUrl: "",
    githubUrl: "",
  },

  {
    title: "E-Commerce Store",
    category: "E-Commerce",
    image: "/images/projects/ecommerce.jpg",
    description:
      "A modern online shopping platform with product and order management.",
    liveUrl: "",
    githubUrl: "",
  },
];

const PortfolioPreview = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <ScrollReveal>
          <div className="mb-16 text-center">

            <div className="inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-5 py-2">

              <span className="h-2 w-2 rounded-full bg-orange-500"></span>

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our Portfolio
              </span>

            </div>

            <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
              Our Recent
              <span className="text-blue-600"> Projects</span>
            </h2>

            <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500"></div>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-500">
              Explore some of our recent projects built with modern
              technologies and a focus on performance, usability and design.
            </p>

          </div>
        </ScrollReveal>

        {/* Project Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-2xl hover:shadow-blue-100/70"
            >

              {/* Project Image */}

              <div className="relative h-60 overflow-hidden bg-slate-100">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90"></div>

                {/* Project Number */}

                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/20 font-bold text-white shadow-lg backdrop-blur-md">
                  0{index + 1}
                </div>

                {/* Category on Image */}

                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

              </div>

              {/* Project Content */}

              <div className="p-7">

                {/* Accent Line */}

                <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 transition-all duration-300 group-hover:w-20"></div>

                <h3 className="text-2xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-[84px] leading-7 text-slate-500">
                  {project.description}
                </p>

                {/* Project Buttons */}

                {(project.liveUrl || project.githubUrl) ? (
                  <div className="mt-7 flex flex-wrap gap-3">

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md shadow-blue-100 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-100"
                      >
                        <FaExternalLinkAlt className="text-sm" />
                        Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition-all duration-300 hover:border-orange-500 hover:bg-slate-900 hover:text-white"
                      >
                        <FaGithub className="text-base" />
                        GitHub
                      </a>
                    )}

                  </div>
                ) : (
                  <div className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-600">
                    <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                    Project Preview Coming Soon
                  </div>
                )}

              </div>

            </motion.div>
          ))}

        </div>

        {/* View All Projects */}

        <ScrollReveal delay={0.3}>
          <div className="mt-14 flex justify-center">

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-200"
            >
              View All Projects

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </Link>

          </div>
        </ScrollReveal>

      </div>

    </section>
  );
};

export default PortfolioPreview;
