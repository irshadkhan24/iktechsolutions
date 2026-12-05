
import { FaCheckCircle, FaRocket, FaUsers, FaLightbulb } from "react-icons/fa";

const About = () => {
  return (
      <main>

        {/* ================= HERO ================= */}
        <section className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-6">

            <div className="max-w-4xl">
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
            </div>

          </div>
        </section>


        {/* ================= WHO WE ARE ================= */}
        <section className="py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">

            {/* Image */}
            <div>
              <img
                src="https://placehold.co/700x500"
                alt="IK Tech Digital And Business Solutions"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            {/* Content */}
            <div>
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
            </div>

          </div>
        </section>


        {/* ================= MISSION / VISION ================= */}
        <section className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-6">

            <div className="mx-auto max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-widest text-[#F47A20]">
                Our Purpose
              </span>

              <h2 className="mt-4 text-4xl font-bold text-gray-900">
                Building Better Digital Experiences
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">

              {/* Mission */}
              <div className="rounded-3xl bg-white p-10 shadow-sm">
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
              </div>

              {/* Vision */}
              <div className="rounded-3xl bg-white p-10 shadow-sm">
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
              </div>

            </div>

          </div>
        </section>


        {/* ================= WHY IK TECH ================= */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">

            <div className="mx-auto max-w-3xl text-center">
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
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-3xl border border-gray-100 p-8 shadow-sm">
                <FaRocket className="text-3xl text-[#F47A20]" />

                <h3 className="mt-6 text-xl font-bold">
                  Modern Technology
                </h3>

                <p className="mt-3 text-gray-600">
                  We use modern development technologies to create fast and
                  scalable applications.
                </p>
              </div>

              <div className="rounded-3xl border border-gray-100 p-8 shadow-sm">
                <FaUsers className="text-3xl text-[#F47A20]" />

                <h3 className="mt-6 text-xl font-bold">
                  Client Focused
                </h3>

                <p className="mt-3 text-gray-600">
                  We understand your requirements and build solutions around
                  your business goals.
                </p>
              </div>

              <div className="rounded-3xl border border-gray-100 p-8 shadow-sm">
                <FaLightbulb className="text-3xl text-[#F47A20]" />

                <h3 className="mt-6 text-xl font-bold">
                  Creative Solutions
                </h3>

                <p className="mt-3 text-gray-600">
                  We combine clean design with practical functionality to
                  create better user experiences.
                </p>
              </div>

              <div className="rounded-3xl border border-gray-100 p-8 shadow-sm">
                <FaCheckCircle className="text-3xl text-[#F47A20]" />

                <h3 className="mt-6 text-xl font-bold">
                  Reliable Support
                </h3>

                <p className="mt-3 text-gray-600">
                  Our relationship doesn't end after development. We provide
                  ongoing support and maintenance.
                </p>
              </div>

            </div>

          </div>
        </section>


        {/* ================= CTA ================= */}
        <section className="bg-blue-600 py-20">
          <div className="mx-auto max-w-5xl px-6 text-center">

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

          </div>
        </section>

      </main>
  );
};

export default About;
