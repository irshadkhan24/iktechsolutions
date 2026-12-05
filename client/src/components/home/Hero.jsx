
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

// SAME STYLE AS TRUSTED COMPANY LOGOS
const revealAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const revealTransition = (delay = 0) => ({
  duration: 0.6,
  delay,
  ease: "easeOut",
});

// RIGHT CARD SLIDE ANIMATION
const cardVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 12 : -12,
  }),

  center: {
    opacity: 1,
    x: 0,
  },

  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -12 : 12,
  }),
};

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  // TYPEWRITER HEADING
  const headingText =
    "We Build Digital Products That Grow Businesses";

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && displayText === headingText) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 500);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText((prev) =>
            isDeleting
              ? headingText.substring(0, prev.length - 1)
              : headingText.substring(0, prev.length + 1)
          );
        },
        isDeleting ? 65 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  // MANUAL SLIDE CHANGE
  const changeSlide = (index) => {
    if (index === activeSlide) return;

    setSlideDirection((prev) => prev * -1);
    setActiveSlide(index);
  };

  // AUTOMATIC SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideDirection((prev) => prev * -1);

      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeSlide];
  const SlideIcon = currentSlide.icon;

  return (
    <section className="overflow-hidden bg-slate-50">

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-20">

        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* LEFT SECTION */}

          <div>

            {/* MOVING BADGE */}

            <motion.div
              variants={revealAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              transition={revealTransition(0)}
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

            {/* MAIN HEADING */}

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={revealTransition(0.1)}
              className="mt-8 min-h-[150px] break-words text-4xl font-black leading-tight text-slate-900 sm:min-h-[190px] sm:text-5xl lg:min-h-[250px] lg:text-7xl"
            >
              {displayText.split(" ").map((word, index) => (
                <span
                  key={index}
                  className="mr-[0.22em] inline-block"
                >
                  {word === "Digital" ? (
                    <span className="text-blue-600">{word}</span>
                  ) : word === "Products" ? (
                    <span className="text-orange-500">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}

              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
                className="inline-block text-orange-500"
              >
                |
              </motion.span>
            </motion.h1>

            {/* DESCRIPTION */}

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={revealAnimation}
              viewport={{ once: false, amount: 0.2 }}
              transition={revealTransition(0.15)}
              className="mt-8 text-lg leading-8 text-gray-600"
            >
              We design and develop high-performance websites,
              web applications and digital solutions that help
              businesses grow online.
            </motion.p>

            {/* BUTTONS */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-5">

              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={revealAnimation}
                viewport={{ once: false, amount: 0.2 }}
                transition={revealTransition(0.3)}
              >
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:bg-orange-500 hover:shadow-orange-200 sm:w-auto sm:px-7"
                >
                  Get Free Quote
                  <FaArrowRight />
                </Link>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={revealAnimation}
                viewport={{ once: false, amount: 0.2 }}
                transition={revealTransition(0.45)}
              >
                <Link
                  to="/portfolio"
                  className="flex w-full justify-center rounded-xl border-2 border-orange-400 px-5 py-4 font-semibold text-slate-800 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:w-auto sm:px-7"
                >
                  View Portfolio
                </Link>
              </motion.div>

            </div>

            {/* FEATURES */}

            <div className="mt-12 grid grid-cols-2 gap-5">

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
                  initial="hidden"
                  whileInView="visible"
                  variants={revealAnimation}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={revealTransition(index * 0.15)}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className={feature.color} />

                  <span className="font-medium text-gray-700">
                    {feature.title}
                  </span>
                </motion.div>
              ))}

            </div>

          </div>

          {/* RIGHT SECTION */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={revealAnimation}
            viewport={{ once: false, amount: 0.2 }}
            transition={revealTransition(0.3)}
            className="relative flex items-center justify-center"
          >

            {/* BACKGROUND DECORATIONS */}

            <div className="absolute -right-0 -top-10 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="absolute -bottom-10 left-0 h-56 w-56 rounded-full bg-orange-200/50 blur-3xl" />

            {/* MAIN CARD */}

            <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl">

              {/* SLIDER AREA */}

              <div className="relative h-[390px]">

                <AnimatePresence
                  initial={false}
                  mode="sync"
                  custom={slideDirection}
                >
                  <motion.div
                    key={activeSlide}
                    custom={slideDirection}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      opacity: {
                        duration: 1.2,
                        ease: "easeInOut",
                      },
                      x: {
                        duration: 1.4,
                        ease: "easeInOut",
                      },
                    }}
                    className="absolute inset-0"
                  >

                    {/* ICON */}

                    <div className="flex justify-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 shadow-lg shadow-blue-200">
                        <SlideIcon className="text-3xl text-white" />
                      </div>
                    </div>

                    {/* TITLE */}

                    <h3 className="mt-6 text-center text-2xl font-extrabold leading-tight text-slate-900">
                      {currentSlide.title}
                    </h3>

                    <p className="mt-2 text-center text-sm font-medium text-slate-500">
                      {currentSlide.subtitle}
                    </p>

                    {/* TECHNOLOGIES */}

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

                    {/* DIVIDER */}

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-orange-500" />

                    {/* FEATURES */}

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

              {/* CLIENTS & PROJECTS */}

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

              {/* BOTTOM LABEL */}

              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                <p className="text-xs font-semibold text-slate-700">
                  <span className="mr-2 text-orange-500">●</span>
                  {currentSlide.bottom}
                </p>
              </div>

              {/* SLIDER INDICATORS */}

              <div className="mt-5 flex justify-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.number}
                    onClick={() => changeSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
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
