
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaCheckCircle,
  FaLaptopCode,
  FaPaintBrush,
  FaChartLine,
} from "react-icons/fa";

const slides = [
  {
    number: "01",
    icon: FaLaptopCode,
    title: "Full Stack Development",
    subtitle: "Powerful Web Applications",
    technologies: ["React.js", "Node.js", "Express", "MongoDB"],
    features: [
      "Custom Web Applications",
      "Secure Backend Systems",
      "Scalable Solutions",
    ],
    bottom: "Building Powerful Digital Products",
  },
  {
    number: "02",
    icon: FaPaintBrush,
    title: "Website & UI/UX Design",
    subtitle: "Modern Digital Experiences",
    technologies: ["UI/UX", "Responsive", "Modern Design", "Frontend"],
    features: [
      "Professional Website Design",
      "Mobile-Friendly Layouts",
      "User-Focused Interfaces",
    ],
    bottom: "Designing Experiences That Connect",
  },
  {
    number: "03",
    icon: FaChartLine,
    title: "SEO & Digital Growth",
    subtitle: "Grow Your Online Presence",
    technologies: ["SEO", "Google Business", "Analytics", "Performance"],
    features: [
      "Search Engine Optimization",
      "Google Business Profile",
      "Website Performance",
    ],
    bottom: "Helping Businesses Grow Online",
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeSlide];
  const SlideIcon = currentSlide.icon;

  return (
    <section className="overflow-hidden bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-20">

        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* LEFT SECTION */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >

            {/* Moving Badge */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mb-2 w-full max-w-md overflow-hidden rounded-full border border-blue-100 bg-blue-50 py-2"
            >
              <div className="flex w-max animate-marquee whitespace-nowrap">

                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 px-4"
                  >
                    <span className="h-2 w-2 rounded-full bg-orange-500" />

                    <span className="text-sm font-semibold text-blue-700">
                      Digital Solutions for Growing Businesses
                    </span>
                  </div>
                ))}

              </div>
            </motion.div>

            {/* Main Heading */}

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 break-words text-4xl font-black leading-tight text-slate-900 sm:text-5xl lg:text-7xl"
            >
              We Build

              <span className="text-blue-600">
                {" "}Digital
              </span>

              <span className="text-orange-500">
                {" "}Products
              </span>

              <br />

              That Grow Businesses
            </motion.h1>

            {/* Description */}

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-8 text-lg leading-8 text-gray-600"
            >
              We design and develop high-performance websites,
              web applications and digital solutions that help
              businesses grow online.
            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-5"
            >
              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:bg-orange-500 hover:shadow-orange-200 sm:w-auto sm:px-7"
              >
                Get Free Quote
                <FaArrowRight />
              </Link>

              <Link
                to="/portfolio"
                className="w-full rounded-xl border-2 border-orange-400 px-5 py-4 text-center font-semibold text-slate-800 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:w-auto sm:px-7"
              >
                View Portfolio
              </Link>
            </motion.div>

            {/* Features */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-12 grid grid-cols-2 gap-5"
            >
              {[
                {
                  title: "SEO Friendly",
                  color: "text-orange-500",
                },
                {
                  title: "Responsive Design",
                  color: "text-blue-600",
                },
                {
                  title: "Fast Performance",
                  color: "text-orange-500",
                },
                {
                  title: "Premium UI",
                  color: "text-blue-600",
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.75 + index * 0.12,
                  }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className={feature.color} />

                  <span className="font-medium text-gray-700">
                    {feature.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>

          {/* RIGHT SECTION */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >

            {/* Background Decorations */}

            <div className="absolute -right-0 -top-10 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="absolute -bottom-10 left-0 h-56 w-56 rounded-full bg-orange-200/50 blur-3xl" />

            {/* Main Card */}

            <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl">

              {/* Animated Content */}

              <div className="relative min-h-[330px]">

                <AnimatePresence mode="wait">

                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.45 }}
                  >

                    {/* Icon */}

                    <div className="flex justify-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 shadow-lg shadow-blue-200">
                        <SlideIcon className="text-3xl text-white" />
                      </div>
                    </div>

                    {/* Title */}

                    <h3 className="mt-6 text-center text-2xl font-extrabold leading-tight text-slate-900">
                      {currentSlide.title}
                    </h3>

                    <p className="mt-2 text-center text-sm font-medium text-slate-500">
                      {currentSlide.subtitle}
                    </p>

                    {/* Technologies */}

                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {currentSlide.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-orange-500" />

                    {/* Features */}

                    <div className="mt-5 space-y-3">
                      {currentSlide.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3"
                        >
                          <FaCheckCircle className="shrink-0 text-sm text-orange-500" />

                          <span className="text-sm font-medium text-slate-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                  </motion.div>

                </AnimatePresence>

              </div>

              {/* Clients & Projects */}

              <div className="mt-5 grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-100 pt-5 text-center">

                <div>
                  <h2 className="text-3xl font-extrabold text-blue-600">
                    5+
                  </h2>

                  <p className="mt-1 text-sm font-medium text-slate-500">
                    Happy Clients
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-extrabold text-orange-500">
                    10+
                  </h2>

                  <p className="mt-1 text-sm font-medium text-slate-500">
                    Projects Completed
                  </p>
                </div>

              </div>

              {/* Bottom Label */}

              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                <p className="text-xs font-semibold text-slate-700">
                  <span className="mr-2 text-orange-500">●</span>
                  {currentSlide.bottom}
                </p>
              </div>

              {/* Slider Indicators */}

              <div className="mt-5 flex justify-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.number}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-500 ${
                      activeSlide === index
                        ? "w-8 bg-orange-500"
                        : "w-2.5 bg-slate-300 hover:bg-blue-500"
                    }`}
                  />
                ))}
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
