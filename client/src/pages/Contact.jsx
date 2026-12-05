
import { useState } from "react";
import { motion } from "framer-motion";

import {
  HiOutlineArrowRight,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <main className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47A20]" />
              LET'S TALK
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Let's Build Something
              <span className="text-[#F47A20]"> Great Together</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Have a project in mind or need help with your digital
              requirements? Tell us about your business and let's discuss
              the right solution for you.
            </p>
          </motion.div>

        </div>
      </section>


      {/* ================= CONTACT SECTION ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2">

            {/* LEFT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-semibold text-blue-600">
                GET IN TOUCH
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                We'd Love To Hear From You
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-600">
                Whether you need a professional website, web application,
                e-commerce solution, UI/UX design or SEO and digital
                marketing services, we're here to help.
              </p>


              {/* CONTACT INFO */}
              <div className="mt-10 space-y-6">

                {/* EMAIL */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    <HiOutlineEnvelope />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Email
                    </h3>

                    <a
                      href="mailto:iktechdigitalsolutions@gmail.com"
                      className="mt-1 block text-gray-600 transition hover:text-[#F47A20]"
                    >
                      iktechdigitalsolutions@gmail.com
                    </a>
                  </div>
                </div>


                {/* PHONE */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-[#F47A20]">
                    <HiOutlinePhone />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Phone
                    </h3>

                    <a
                      href="tel:+919167959890"
                      className="mt-1 block text-gray-600 transition hover:text-[#F47A20]"
                    >
                      +91 91679 59890
                    </a>
                  </div>
                </div>


                {/* LOCATION */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    <HiOutlineMapPin />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Location
                    </h3>

                    <p className="mt-1 text-gray-600">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>


                {/* WORKING HOURS */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-[#F47A20]">
                    <HiOutlineClock />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Working Hours
                    </h3>

                    <p className="mt-1 text-gray-600">
                      Monday – Saturday
                    </p>

                    <p className="text-gray-600">
                      10:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>

              </div>


              {/* QUICK POINTS */}
              <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="text-lg font-bold">
                  What You Can Discuss With Us
                </h3>

                <div className="mt-5 space-y-3">

                  {[
                    "Website & Web Application Development",
                    "MERN Stack Development",
                    "E-Commerce Solutions",
                    "UI/UX Design",
                    "SEO & Digital Marketing",
                    "Data Analysis, MIS & Dashboards",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >
                      <HiOutlineCheckCircle className="shrink-0 text-xl text-[#F47A20]" />

                      <span className="text-gray-700">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>
              </div>

            </motion.div>


            {/* ================= FORM ================= */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-gray-200 bg-white p-7 shadow-lg sm:p-9"
            >
              <p className="font-semibold text-blue-600">
                SEND A MESSAGE
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Tell Us About Your Project
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                Fill out the form below and we'll get back to you
                regarding your requirements.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  />
                </div>


                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  />
                </div>


                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  />
                </div>


                {/* SERVICE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Service Required
                  </label>

                  <select
                    name="service"
                    required
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">
                      Select a service
                    </option>

                    <option value="web-development">
                      Web Development & Data Analytics
                    </option>

                    <option value="e-commerce">
                      E-Commerce Development
                    </option>

                    <option value="ui-ux">
                      UI/UX Design
                    </option>

                    <option value="seo">
                      SEO & Digital Marketing
                    </option>

                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>


                {/* BUDGET */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Estimated Budget
                  </label>

                  <select
                    name="budget"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">
                      Select your budget
                    </option>

                    <option value="under-25k">
                      Under ₹25,000
                    </option>

                    <option value="25k-50k">
                      ₹25,000 – ₹50,000
                    </option>

                    <option value="50k-1l">
                      ₹50,000 – ₹1,00,000
                    </option>

                    <option value="above-1l">
                      Above ₹1,00,000
                    </option>

                    <option value="not-sure">
                      Not Sure
                    </option>
                  </select>
                </div>


                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Project Details
                  </label>

                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us about your project, requirements or goals..."
                    required
                    className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#F47A20] focus:ring-2 focus:ring-orange-100"
                  />
                </div>


                {/* SUCCESS MESSAGE */}
                {submitted && (
                  <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                    Thank you! Your enquiry has been received.
                    We'll get back to you soon.
                  </div>
                )}


                {/* BUTTON */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#F47A20]"
                >
                  Send Message
                  <HiOutlineArrowRight className="text-xl" />
                </button>

              </form>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="bg-gray-950 py-20 text-white">
        <motion.div
          className="mx-auto max-w-4xl px-6 text-center lg:px-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >

          <p className="font-semibold text-[#F47A20]">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Let's Turn Your Idea Into Reality
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            From websites and web applications to e-commerce,
            data solutions and digital marketing, we can help
            you build the right digital solution for your business.
          </p>

          <a
            href="mailto:iktech@services.com"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#F47A20] px-7 py-3.5 font-bold text-white transition hover:bg-blue-700"
          >
            Email Us
            <HiOutlineArrowRight className="text-xl" />
          </a>

        </motion.div>
      </section>

    </main>
  );
};

export default Contact;
