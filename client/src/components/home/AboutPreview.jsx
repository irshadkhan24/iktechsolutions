
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import ScrollReveal from "../common/ScrollReveal";

import aboutImage1 from "../../assets/images/aboutus.png";
import aboutImage2 from "../../assets/images/aboutus1.png";
import aboutImage3 from "../../assets/images/aboutus2.png";

const images = [aboutImage1, aboutImage2, aboutImage3];

const AboutPreview = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const features = [
    "MERN Stack Development",
    "UI / UX Design",
    "SEO Optimization",
    "Website Maintenance",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT SIDE - IMAGE */}
          <ScrollReveal direction="left" duration={0.9}>
            <div className="relative">

              {/* Decorative Background */}
              <div className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-3xl border-l-4 border-t-4 border-orange-500"></div>

              <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-br-3xl border-b-4 border-r-4 border-blue-600"></div>

              {/* Main Image Slider */}
              <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">

                <div className="relative aspect-[4/3] w-full">
                  {images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`IK Tech Web Agency - Digital Solutions ${index + 1}`}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                        currentImage === index
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    />
                  ))}
                </div>

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent"></div>

                {/* Bottom Text */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 p-7">
                  <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
                    IK Tech
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Building Digital Experiences
                  </h3>
                </div>

                {/* Slider Indicators */}
                <div className="absolute bottom-5 right-6 z-20 flex gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        currentImage === index
                          ? "w-8 bg-orange-500"
                          : "w-2.5 bg-white/80 hover:bg-white"
                      }`}
                    />
                  ))}
                </div>

              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT SIDE - CONTENT */}
          <div className="mt-8 lg:mt-0">

            <ScrollReveal direction="right">

              {/* Section Label */}
              <div className="inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-5 py-2">

                <span className="h-2 w-2 rounded-full bg-orange-500"></span>

                <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
                  About Us
                </span>

              </div>

              {/* Heading */}
              <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl">

                We Build Powerful

                <span className="text-blue-600">
                  {" "}Digital
                </span>

                <span className="text-orange-500">
                  {" "}Solutions
                </span>

              </h2>

              {/* Accent Line */}
              <div className="mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500"></div>

              {/* Description */}
              <p className="mt-7 text-base leading-8 text-slate-600">
                IK Tech Web Agency helps startups, businesses and
                enterprises build modern websites, web applications
                and scalable digital products using the latest
                technologies.
              </p>

              <p className="mt-4 leading-8 text-slate-500">
                We focus on clean design, reliable development,
                responsive experiences and digital solutions that
                support business growth.
              </p>

            </ScrollReveal>

            {/* Features */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">

              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                    ease: "easeOut",
                  }}
                  className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
                >

                  <FaCheckCircle className="shrink-0 text-lg text-orange-500 transition-colors group-hover:text-blue-600" />

                  <span className="font-semibold text-slate-700">
                    {feature}
                  </span>

                </motion.div>
              ))}

            </div>

            {/* Button */}
            <ScrollReveal delay={0.2}>
              <div className="mt-10">

                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-200"
                >
                  Learn More About Us

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </Link>

              </div>
            </ScrollReveal>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutPreview;
