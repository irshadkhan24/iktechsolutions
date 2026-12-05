
import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
  FiCode,
  FiLayers,
} from "react-icons/fi";

const projects = [
  {
    title: "Zircon Home",
    category: "Business Website",
    description:
      "A professional construction and interior design website featuring company information, services, completed projects, and a dynamic content management system.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://zirconhome.com",
    github: "https://github.com/irshadkhan24/zirconhome",
    previewType: "website",
    linkLabel: "Live Demo",
  },
  {
    title: "Zircon Home – Admin Panel & CMS",
    category: "Web Application",
    description:
      "A full-stack content management system for managing website content, services, testimonials, and projects using React, Node.js, Express.js, and MongoDB.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    live: "https://zirconhome.com/admin/admin.html",
    github: "https://github.com/irshadkhan24/zirconhome",
    previewType: "website",
    linkLabel: "Open Admin Panel",
  },
  {
    title: "Employee Management System",
    category: "Web Application",
    description:
      "An employee management application for maintaining employee records, organizing workforce information, and managing data through a user-friendly interface.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/projects/employee-management.png",
    live: "",
    github: "",
    previewType: "image",
    linkLabel: "Live Demo",
  },
  {
    title: "Coffee Shop Website",
    category: "Website Development",
    description:
      "A modern, responsive coffee shop website with an attractive layout, coffee product showcase, and a smooth browsing experience across devices.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://websitedesign-theta.vercel.app/",
    github: "",
    previewType: "website",
    linkLabel: "Live Demo",
  },
  {
    title: "Notes App – MERN Stack",
    category: "Web Application",
    description:
      "A full-stack notes management application designed to create, organize, and manage notes with a clean interface and MongoDB-backed data storage.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    live: "https://notesapp-mern-woad.vercel.app/",
    github: "",
    previewType: "website",
    linkLabel: "Live Demo",
  },
  {
    title: "Business Landing Page",
    category: "Website Development",
    description:
      "A modern, responsive landing page designed to showcase business services, strengthen online presence, and encourage customer enquiries.",
    tech: ["React", "CSS", "JavaScript"],
    image: "/projects/landing-page.png",
    live: "",
    github: "",
    previewType: "image",
    linkLabel: "Live Demo",
  },
];

const categories = [
  "All Projects",
  "Business Website",
  "Web Application",
  "Website Development",
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [failedPreviews, setFailedPreviews] = useState([]);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const markPreviewFailed = (title) => {
    setFailedPreviews((previous) =>
      previous.includes(title) ? previous : [...previous, title]
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-16 text-white sm:py-20">

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-medium text-orange-400">
              <FiLayers />
              Our Portfolio
            </span>

            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ideas Into Digital
              <span className="block text-orange-400">
                Experiences.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Explore our selected web development projects,
              business websites, and custom digital solutions
              built with a focus on design, functionality, and
              user experience.
            </p>

            <a
              href="#projects"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Explore Projects
              <FiArrowUpRight size={18} />
            </a>
          </motion.div>

        </div>
      </section>


      {/* ================= PROJECTS SECTION ================= */}
      <section
        id="projects"
        className="scroll-mt-20 px-5 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            {/* SECTION HEADING */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500 sm:text-sm">
                Selected Work
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Projects That Make an Impact
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                Websites and applications built to solve real
                problems through thoughtful design and development.
              </p>
            </motion.div>


            {/* CATEGORY FILTERS */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5 }}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    activeCategory === category
                      ? "border-orange-500 bg-orange-500 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-orange-400 hover:text-orange-500"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

          </div>


          {/* PROJECT CARDS */}
          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProjects.map((project, index) => {
              const previewFailed = failedPreviews.includes(project.title);

              return (
                <motion.article
                  key={`${activeCategory}-${project.title}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1,
                  }}
                  className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                >

                  {/* PREVIEW */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-slate-100">

                    {!previewFailed &&
                      project.previewType === "website" &&
                      project.live && (
                        <iframe
                          src={project.live}
                          title={`${project.title} preview`}
                          loading="lazy"
                          className="pointer-events-none absolute left-0 top-0 h-[250%] w-[250%] origin-top-left scale-[0.4] border-0 bg-white"
                          sandbox="allow-scripts allow-same-origin allow-forms"
                          referrerPolicy="strict-origin-when-cross-origin"
                          onError={() => markPreviewFailed(project.title)}
                        />
                      )}

                    {!previewFailed &&
                      project.previewType === "image" &&
                      project.image && (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          onError={() => markPreviewFailed(project.title)}
                        />
                      )}

                    {(previewFailed ||
                      (project.previewType === "image" && !project.image)) && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-slate-700 px-4 text-center text-white">
                        <FiCode size={32} />

                        <span className="text-sm font-semibold">
                          {project.title}
                        </span>

                        <span className="text-xs text-slate-300">
                          Project Preview
                        </span>
                      </div>
                    )}

                    <span className="absolute left-3 top-3 z-10 max-w-[85%] truncate rounded-md border border-slate-200/70 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-sm sm:text-xs">
                      {project.category}
                    </span>

                  </div>


                  {/* PROJECT DETAILS */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">

                    <h3 className="text-base font-bold leading-6 text-slate-900 transition group-hover:text-orange-500 sm:text-lg">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[13px] leading-5 text-slate-600 sm:text-sm sm:leading-[1.4rem]">
                      {project.description}
                    </p>


                    {/* TECH STACK */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium leading-4 text-slate-700 sm:text-xs"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>


                    {/* BUTTONS */}
                    {(project.live || project.github) && (
                      <div className="mt-auto mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 sm:text-sm"
                          >
                            {project.linkLabel || "Live Demo"}
                            <FiExternalLink size={14} />
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 sm:text-sm"
                          >
                            <FiGithub size={14} />
                            Source Code
                          </a>
                        )}

                      </div>
                    )}

                  </div>
                </motion.article>
              );
            })}

          </div>
        </div>
      </section>


      {/* ================= CALL TO ACTION ================= */}
      <section className="px-5 pb-14 sm:pb-16">

        <motion.div
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-orange-500 px-5 py-10 text-center text-white sm:px-10 sm:py-12"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-2xl font-bold sm:text-3xl">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            Let&apos;s build a modern website or custom web application
            to bring your business ideas to life.
          </p>

          <a
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-slate-100"
          >
            Let&apos;s Talk
            <FiArrowUpRight size={18} />
          </a>
        </motion.div>

      </section>

    </main>
  );
};

export default Portfolio;
