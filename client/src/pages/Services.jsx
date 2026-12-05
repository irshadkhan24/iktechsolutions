
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ServiceGrid from "../components/services/ServiceGrid";

const Services = () => {
  return (
    <main className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center lg:px-8 lg:py-28">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-semibold text-orange-500">
              OUR SERVICES
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Digital Solutions For Your Business
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              We design and develop modern websites, web applications
              and digital solutions that help businesses grow online.
            </p>
          </motion.div>

        </div>
      </section>


      {/* ================= SERVICES GRID ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <p className="font-semibold text-blue-600">
              WHAT WE DO
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our Services
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              From professional websites to custom web applications,
              we provide complete digital solutions based on your
              business requirements.
            </p>
          </motion.div>

          <ServiceGrid />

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
          <h2 className="text-3xl font-bold sm:text-4xl">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            Let's discuss your requirements and build a digital
            solution that helps your business grow.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-orange-500"
          >
            Get a Free Quote
          </Link>
        </motion.div>

      </section>

    </main>
  );
};

export default Services;
