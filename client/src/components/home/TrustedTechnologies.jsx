
import { motion } from "framer-motion";
import ScrollReveal from "../common/ScrollReveal";

const technologies = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MSSQL",
  "Python",
  "Tailwind CSS",
  "REST APIs",
  "JWT Authentication",
  "Git",
  "GitHub",
  "InkScape"
];

const TrustedTechnologies = () => {
  return (
    <section className="border-y border-slate-100 bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}
        <ScrollReveal>
          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Trusted Technologies
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
              Built With Modern Technology
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-slate-500">
              We use modern and scalable technologies to build fast,
              reliable and high-performance digital products.
            </p>

          </div>
        </ScrollReveal>

        {/* TECHNOLOGIES */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">

          {technologies.map((technology, index) => (
            <motion.div
              key={technology}
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (index % 6) * 0.08,
                ease: "easeOut",
              }}
              className="
                flex min-h-[72px] w-[calc(50%-8px)]
                items-center justify-center
                rounded-2xl border border-slate-200
                bg-slate-50 px-4 text-center
                transition duration-300
                hover:-translate-y-1
                hover:border-blue-300
                hover:bg-blue-50
                hover:shadow-md
                sm:w-[calc(33.333%-11px)]
                md:w-[calc(25%-12px)]
                lg:w-[calc(12.5%-14px)]
              "
            >
              <span className="text-sm font-semibold text-slate-700">
                {technology}
              </span>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default TrustedTechnologies;
