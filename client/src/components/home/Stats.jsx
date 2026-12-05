
import { motion } from "framer-motion";
import ScrollReveal from "../common/ScrollReveal";

const Stats = () => {
  const stats = [
    {
      number: "10+",
      title: "Projects Delivered",
      description: "Modern digital solutions delivered",
    },
    {
      number: "8+",
      title: "Technologies",
      description: "Modern tools and technologies",
    },
    {
      number: "100%",
      title: "Commitment",
      description: "Focused on quality and results",
    },
    {
      number: "24/7",
      title: "Support",
      description: "Support whenever you need us",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-blue-600 py-20 md:py-24">

      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center text-white">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-100">
              Our Numbers
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
              Our Impact
            </h2>

            <p className="mt-5 text-base leading-7 text-blue-100 md:text-lg">
              We focus on delivering reliable, scalable and high-quality
              digital solutions for businesses.
            </p>

          </div>
        </ScrollReveal>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="group rounded-3xl border border-white/20
              bg-white/10 p-6 text-center backdrop-blur-sm
              transition duration-300 hover:-translate-y-2
              hover:bg-white/15 hover:shadow-2xl sm:p-8"
            >

              <h3 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {stat.number}
              </h3>

              <p className="mt-3 text-base font-semibold text-white sm:text-lg">
                {stat.title}
              </p>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                {stat.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;
