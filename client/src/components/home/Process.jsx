
import { motion } from "framer-motion";

import {
  FaClipboardList,
  FaPenNib,
  FaCode,
  FaBug,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

import ScrollReveal from "../common/ScrollReveal";

const process = [
  {
    icon: <FaClipboardList />,
    title: "Requirement Discussion",
    description:
      "Understanding your business goals and project requirements to build the right digital solution.",
  },
  {
    icon: <FaPenNib />,
    title: "Planning & UI Design",
    description:
      "Creating wireframes, modern UI designs and a clear project roadmap for a smooth development process.",
  },
  {
    icon: <FaCode />,
    title: "Development",
    description:
      "Building fast, secure, responsive and scalable websites and applications using modern technologies.",
  },
  {
    icon: <FaBug />,
    title: "Testing & Quality",
    description:
      "Testing functionality, checking performance and fixing issues to ensure a reliable final product.",
  },
  {
    icon: <FaRocket />,
    title: "Deployment",
    description:
      "Deploying your website or application with proper hosting, domain configuration and production setup.",
  },
  {
    icon: <FaHeadset />,
    title: "Support & Maintenance",
    description:
      "Providing technical support, regular updates, bug fixes and ongoing website maintenance.",
  },
];

const Process = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl"></div>

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <ScrollReveal>
          <div className="mb-16 text-center">

            <div className="inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-5 py-2">

              <span className="h-2 w-2 rounded-full bg-orange-500"></span>

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our Process
              </span>

            </div>

            <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
              How We
              <span className="text-blue-600"> Work</span>
            </h2>

            <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500"></div>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-500">
              From the first discussion to final deployment, we follow
              a structured approach to turn your ideas into successful
              digital solutions.
            </p>

          </div>
        </ScrollReveal>

        {/* Process Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {process.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: false,
                amount: 0.15,
              }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.12,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-100/60"
            >

              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-orange-500 transition-transform duration-500 group-hover:scale-x-100"></div>

              {/* Step Number */}
              <div className="absolute right-7 top-7 text-5xl font-black text-slate-100 transition-colors duration-300 group-hover:text-orange-100">
                0{index + 1}
              </div>

              {/* Icon */}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 text-3xl text-white shadow-lg shadow-blue-200 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-orange-200">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="mt-7 text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600 md:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-500">
                {item.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 transition-all duration-300 group-hover:w-20"></div>

            </motion.div>

          ))}

        </div>

        {/* Bottom Message */}
        <ScrollReveal delay={0.15}>
          <div className="mt-14 text-center">

            <p className="text-base font-medium text-slate-600">
              <span className="font-bold text-orange-500">Your Vision</span>
              {" "}+
              <span className="font-bold text-blue-600"> Our Expertise</span>
              {" "} = Better Digital Solutions
            </p>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Process;
