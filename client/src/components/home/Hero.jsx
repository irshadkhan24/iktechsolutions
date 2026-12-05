
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaLaptopCode,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SECTION */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* Moving Badge */}

            <div className="relative mb-2 w-full max-w-md overflow-hidden rounded-full border border-blue-100 bg-blue-50 py-2">
              <div className="flex w-max animate-marquee whitespace-nowrap">

                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 px-4"
                  >
                    <span className="h-2 w-2 rounded-full bg-orange-500"></span>

                    <span className="text-sm font-semibold text-blue-700">
                      Digital Solutions for Growing Businesses
                    </span>
                  </div>
                ))}

              </div>
            </div>

            {/* Main Heading */}

            <h1 className="text-5xl lg:text-7xl font-black mt-8 leading-tight text-slate-900">

              We Build

              <span className="text-blue-600">
                {" "}Digital
              </span>

              <span className="text-orange-500">
                {" "}Products
              </span>

              <br />

              That Grow Businesses

            </h1>

            {/* Description */}

            <p className="text-gray-600 text-lg mt-8 leading-8">
              We design and develop high-performance websites,
              web applications and digital solutions that help
              businesses grow online.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/contact"
                className="bg-blue-600 text-white px-7 py-4 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-blue-200 hover:bg-orange-500 hover:shadow-orange-200 transition-all duration-300"
              >
                Get Free Quote
                <FaArrowRight />
              </Link>

              <Link
                to="/portfolio"
                className="border-2 border-orange-400 text-slate-800 px-7 py-4 rounded-xl font-semibold hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
              >
                View Portfolio
              </Link>

            </div>

            {/* Features */}

            <div className="grid grid-cols-2 gap-5 mt-12">

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-orange-500" />
                <span className="text-gray-700 font-medium">
                  SEO Friendly
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />
                <span className="text-gray-700 font-medium">
                  Responsive Design
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-orange-500" />
                <span className="text-gray-700 font-medium">
                  Fast Performance
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />
                <span className="text-gray-700 font-medium">
                  Premium UI
                </span>
              </div>

            </div>

          </motion.div>

          {/* RIGHT SECTION */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center relative"
          >

            {/* Background Decoration */}

            <div className="absolute w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40 -top-10 -right-5"></div>

            <div className="absolute w-52 h-52 bg-orange-200 rounded-full blur-3xl opacity-40 bottom-0 -left-5"></div>

            {/* Main Card */}

            <div className="relative bg-white rounded-3xl border border-slate-100 shadow-2xl p-10 w-full max-w-md hover:-translate-y-2 transition-transform duration-500">

              {/* Icon */}

              <div className="bg-gradient-to-br from-blue-600 to-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200">

                <FaLaptopCode className="text-white text-4xl" />

              </div>

              <h3 className="text-3xl font-bold text-center mt-8 text-slate-900">

                Full Stack Development

              </h3>

              <p className="text-gray-600 text-center mt-5 font-medium">

                React <span className="text-orange-500">•</span>
                {" "}Node.js <span className="text-orange-500">•</span>
                {" "}Express <span className="text-orange-500">•</span>
                {" "}MongoDB

              </p>

              {/* Divider */}

              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 mx-auto mt-7"></div>

              {/* Stats */}

              <div className="grid grid-cols-2 gap-5 mt-10 text-center">

                <div className="border-r border-gray-200">

                  <h2 className="text-3xl font-bold text-blue-600">
                    100+
                  </h2>

                  <p className="text-gray-500 mt-1 font-medium">
                    Clients
                  </p>

                </div>

                <div>

                  <h2 className="text-3xl font-bold text-orange-500">
                    250+
                  </h2>

                  <p className="text-gray-500 mt-1 font-medium">
                    Projects
                  </p>

                </div>

              </div>

              {/* Bottom Label */}

              <div className="mt-9 bg-slate-50 rounded-xl p-4 text-center border border-slate-100">

                <p className="text-sm font-semibold text-slate-700">
                  <span className="text-orange-500">●</span>
                  {" "}Building Digital Experiences That Matter
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
