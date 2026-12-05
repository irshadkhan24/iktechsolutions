
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  FaCheckCircle,
  FaUsers,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import ScrollReveal from "../common/ScrollReveal";

import whyImage1 from "../../assets/images/whychoose.png";
import whyImage2 from "../../assets/images/whychoose1.png";
import whyImage3 from "../../assets/images/whychoose2.png";
import whyImage4 from "../../assets/images/whychoose3.png";

const images = [whyImage1, whyImage2, whyImage3, whyImage4];

const features = [
  {
    icon: <FaUsers className="text-3xl text-blue-600" />,
    title: "Experienced Team",
    description:
      "Our skilled developers build scalable and modern web applications.",
  },
  {
    icon: <FaRocket className="text-3xl text-blue-600" />,
    title: "Fast Delivery",
    description:
      "We deliver projects on time without compromising quality.",
  },
  {
    icon: <FaHeadset className="text-3xl text-blue-600" />,
    title: "24/7 Support",
    description:
      "Dedicated support whenever you need assistance.",
  },
];

const WhyChooseUs = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT SIDE - CONTENT */}
          <div>

            <ScrollReveal direction="left">

              <span className="font-semibold uppercase tracking-widest text-blue-600">
                Why Choose Us
              </span>

              <h2 className="mt-5 text-4xl font-black leading-tight text-slate-900 md:text-5xl">
                Why Businesses Choose
                <span className="text-blue-600"> IK Tech</span>
              </h2>

              <div className="mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500" />

              <p className="mt-6 leading-8 text-slate-600">
                We create high-quality websites and digital products
                that help businesses grow faster with modern technology.
              </p>

            </ScrollReveal>

            {/* FEATURES */}
            <div className="mt-10 space-y-7">

              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: "easeOut",
                  }}
                  className="group flex gap-5 rounded-xl p-3 transition-all duration-300 hover:bg-white hover:shadow-md"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-orange-50">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>

                </motion.div>
              ))}

            </div>

            {/* BUTTON */}
            <ScrollReveal delay={0.15}>
              <Link
                to="/contact"
                className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500"
              >
                <FaCheckCircle />
                Get Started
                <span className="text-xl">→</span>
              </Link>
            </ScrollReveal>

          </div>

          {/* RIGHT SIDE - IMAGE SLIDER */}
          <ScrollReveal direction="right" duration={0.9}>
            <div className="relative flex justify-center">

              {/* DECORATIVE BORDERS */}
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-tr-3xl border-r-4 border-t-4 border-orange-500" />

              <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-bl-3xl border-b-4 border-l-4 border-blue-600" />

              {/* MAIN IMAGE */}
              <div className="relative w-full overflow-hidden rounded-3xl border-4 border-white shadow-2xl">

                <img
                  key={currentImage}
                  src={images[currentImage]}
                  alt="Why Choose IK Tech - Professional Digital Solutions"
                  className="h-[350px] w-full object-cover transition-all duration-700 md:h-[480px]"
                />

                {/* IMAGE OVERLAY */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />

                {/* BOTTOM TEXT */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-7">

                  <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
                    IK Tech
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                    Technology That Drives Growth
                  </h3>

                </div>

                {/* SLIDER INDICATORS */}
                <div className="absolute bottom-5 right-6 z-10 flex gap-2">

                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentImage === index
                          ? "w-7 bg-orange-500"
                          : "w-2.5 bg-white/80"
                      }`}
                    />
                  ))}

                </div>

              </div>

            </div>
          </ScrollReveal>

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;
