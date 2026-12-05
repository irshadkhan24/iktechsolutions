
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import whoare from "../assets/images/whoare.png";
import whoare1 from "../assets/images/whoare1.png";
import whoare2 from "../assets/images/whoare2.png";
import whoare3 from "../assets/images/whoare3.png";

import {
  FaCheckCircle,
  FaRocket,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";

const About = () => {
  const images = [whoare, whoare1, whoare2, whoare3];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main>

      {/* ================= HERO ================= */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-semibold uppercase tracking-widest text-[#F47A20]">
              About IK Tech
            </span>

            <h1 className="mt-5 text-5xl font-bold leading-tight text-gray-900 md:text-6xl">
              We Build Digital Solutions
              <span className="text-[#F47A20]"> That Grow Businesses</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              IK Tech Web Agency helps startups, businesses and enterprises
              build modern websites, web applications and scalable digital
              products using modern technologies.
            </p>
          </motion.div>

        </div>
      </section>


      {/* ================= WHO WE ARE ================= */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">

          {/* Image Slideshow */}
          <motion.div
            className="relative aspect-[7/5] w-full overflow-hidden rounded-3xl shadow-xl"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >

            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`IK Tech Digital Solutions - ${index + 1}`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                  currentImage === index
                    ? "opacity-100"
                    : "opacity-0"
                }`}
              />
            ))}

            {/* Image Indicators */}
            <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentImage === index
                      ? "w-8 bg-[#F47A20]"
                      : "w-2.5 bg-white/70"
                  }`}
                />
              ))}
            </div>

          </motion.div>


          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-semibold uppercase tracking-widest text-[#F47A20]">
              Who We Are
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Technology, Creativity & Business Growth
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              At IK Tech, we believe technology should solve real business
              problems. We create digital experiences that are modern,
              reliable and easy to use.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From professional business websites to custom web
              applications, we work with businesses to turn their ideas
              into practical digital products.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#F47A20]" />
                <span className="font-medium">
                  Modern Technologies
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#F47A20]" />
                <span className="font-medium">
                  Clean & Scalable Code
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#F47A20]" />
                <span className="font-medium">
                  Responsive Design
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#F47A20]" />
                <span className="font-medium">
                  Long-Term Support
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </section>


      {/* ================= MISSION / VISION ================= */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-semibold uppercase tracking-widest text-[#F47A20]">
              Our Purpose
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Building Better Digital Experiences
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">

            {/* Mission */}
            <motion.div
              className="rounded-3xl bg-white p-10 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-[#F47A20]">
                <FaRocket />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                Our mission is to help businesses establish a strong digital
                presence through modern, reliable and result-focused
                technology solutions.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="rounded-3xl bg-white p-10 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-[#F47A20]">
                <FaLightbulb />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                Our vision is to become a trusted technology partner for
                businesses looking to innovate, grow and succeed digitally.
              </p>
            </motion.div>

          </div>

        </div>
      </section>


      {/* ================= WHY IK TECH ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-semibold uppercase tracking-widest text-[#F47A20]">
              Why IK Tech
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Why Businesses Choose Us
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              We combine technology, design and business understanding to
              create digital solutions that deliver real value.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {/* Card 1 */}
            <motion.div
              className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0 }}
            >
              <FaRocket className="text-3xl text-[#F47A20]" />

              <h3 className="mt-6 text-xl font-bold">
                Modern Technology
              </h3>

              <p className="mt-3 text-gray-600">
                We use modern development technologies to create fast and
                scalable applications.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              <FaUsers className="text-3xl text-[#F47A20]" />

              <h3 className="mt-6 text-xl font-bold">
                Client Focused
              </h3>

              <p className="mt-3 text-gray-600">
                We understand your requirements and build solutions around
                your business goals.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <FaLightbulb className="text-3xl text-[#F47A20]" />

              <h3 className="mt-6 text-xl font-bold">
                Creative Solutions
              </h3>

              <p className="mt-3 text-gray-600">
                We combine clean design with practical functionality to
                create better user experiences.
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.36 }}
            >
              <FaCheckCircle className="text-3xl text-[#F47A20]" />

              <h3 className="mt-6 text-xl font-bold">
                Reliable Support
              </h3>

              <p className="mt-3 text-gray-600">
                Our relationship doesn't end after development. We provide
                ongoing support and maintenance.
              </p>
            </motion.div>

          </div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="bg-blue-600 py-20">
        <motion.div
          className="mx-auto max-w-5xl px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Ready to Build Something Great?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-orange-100">
            Let's turn your idea into a professional digital product that
            helps your business grow.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-[#F47A20] transition hover:bg-gray-100"
          >
            Let's Work Together
          </a>

        </motion.div>
      </section>

    </main>
  );
};

export default About;
