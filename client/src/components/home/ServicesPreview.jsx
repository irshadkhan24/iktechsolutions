
import { Link } from "react-router-dom";

import {
  FaLaptopCode,
  FaServer,
  FaCogs,
  FaShoppingCart,
  FaPaintBrush,
  FaSearch,
} from "react-icons/fa";

import ScrollReveal from "../common/ScrollReveal";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Website Development",
    description:
      "Modern, responsive and SEO-friendly business websites.",
  },
  {
    icon: <FaServer />,
    title: "MERN Stack Development",
    description:
      "React, Node.js, Express & MongoDB web applications.",
  },
  {
    icon: <FaCogs />,
    title: "Custom Web Applications",
    description:
      "Powerful web applications tailored to your business processes and requirements.",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce",
    description:
      "Professional online stores with secure payment and order management.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    description:
      "Improve Google rankings, search visibility and organic traffic.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    description:
      "Clean, modern and user-friendly interface design.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background Decorations */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl" />

      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-orange-100/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <ScrollReveal>
          <div className="text-center mb-16">

            <span className="inline-flex items-center gap-2 text-orange-500 font-bold uppercase tracking-[0.2em] text-sm">
              <span className="w-8 h-[2px] bg-orange-500" />
              Our Services
              <span className="w-8 h-[2px] bg-orange-500" />
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-5 text-slate-900">
              What We Can Do{" "}
              <span className="text-blue-600">
                For You
              </span>
            </h2>

            <p className="text-slate-600 mt-6 max-w-2xl mx-auto leading-7">
              We provide complete digital solutions to help your business
              grow faster in today's competitive market.
            </p>

          </div>
        </ScrollReveal>

        {/* Services Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <ScrollReveal
              key={index}
              delay={index * 0.12}
              duration={0.7}
            >
              <div
                className="group relative bg-white rounded-3xl p-8
                border border-slate-200/80
                shadow-sm
                hover:shadow-xl hover:shadow-blue-900/10
                hover:-translate-y-2
                hover:border-blue-200
                transition-all duration-300"
              >

                {/* Top Accent Line */}
                <div
                  className="absolute top-0 left-8 right-8 h-1
                  bg-gradient-to-r from-blue-600 to-orange-500
                  rounded-b-full scale-x-0 group-hover:scale-x-100
                  transition-transform duration-300 origin-left"
                />

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl
                  bg-blue-50 text-blue-600
                  flex items-center justify-center
                  text-3xl
                  group-hover:bg-blue-600
                  group-hover:text-white
                  group-hover:rotate-3
                  transition-all duration-300"
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  className="text-xl md:text-2xl font-bold mt-7 text-slate-900
                  group-hover:text-blue-700 transition-colors duration-300"
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mt-4 leading-7">
                  {service.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-7 flex items-center gap-2">

                  <span
                    className="w-8 h-[3px] rounded-full bg-orange-500
                    group-hover:w-14 transition-all duration-300"
                  />

                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    IK Tech Solutions
                  </span>

                </div>

              </div>
            </ScrollReveal>
          ))}

        </div>

        {/* View All Services Button */}
        <ScrollReveal delay={0.3}>
          <div className="mt-14 flex justify-center">

            <Link
              to="/services"
              className="group inline-flex items-center gap-3
              rounded-xl bg-blue-600
              px-8 py-4
              font-semibold text-white
              shadow-lg shadow-blue-600/20
              transition-all duration-300
              hover:bg-orange-500
              hover:-translate-y-1
              hover:shadow-xl hover:shadow-orange-500/20"
            >
              View All Services

              <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>

            </Link>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default ServicesPreview;
