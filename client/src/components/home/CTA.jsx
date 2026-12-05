
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 py-24">

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      {/* Orange Decorative Lines */}

      <div className="pointer-events-none absolute left-0 top-0 h-1 w-1/3 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-80" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-1 w-1/3 bg-gradient-to-l from-transparent via-orange-400 to-transparent opacity-80" />

      {/* Content */}

      <div className="relative mx-auto max-w-4xl px-6 text-center">

        {/* Label */}

        <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-md">

          <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_10px_#F97316]"></span>

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Let's Work Together
          </p>

        </div>

        {/* Heading */}

        <h2 className="mt-7 text-4xl font-black leading-tight text-white md:text-6xl">

          Have a Project

          <span className="text-orange-400">
            {" "}in Mind?
          </span>

        </h2>

        {/* Description */}

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
          Let's turn your idea into a modern, high-performance digital
          product that helps your business grow.
        </p>

        {/* Buttons */}

        <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">

          <Link
            to="/contact"
            className="group inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg shadow-orange-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-xl"
          >
            Get a Free Quote

            <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>

          </Link>

          <Link
            to="/portfolio"
            className="group inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-white/20"
          >
            View Our Work

            <span className="ml-3 text-xl text-orange-400 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>

          </Link>

        </div>

        {/* Services Trust Text */}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm font-medium text-blue-100">

          <span>Website Development</span>

          <span className="text-orange-400">•</span>

          <span>MERN Applications</span>

          <span className="text-orange-400">•</span>

          <span>E-Commerce</span>

          <span className="text-orange-400">•</span>

          <span>SEO</span>

        </div>

        {/* Bottom Accent */}

        <div className="mx-auto mt-10 h-1 w-20 rounded-full bg-gradient-to-r from-blue-300 via-white to-orange-400"></div>

      </div>

    </section>
  );
};

export default CTA;
