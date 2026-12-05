
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollReveal from "../common/ScrollReveal";
import PricingCard from "./PricingCard";

const plans = [
  {
    plan: "Basic",
    price: "₹9,999",
    description:
      "Perfect for small businesses and startups looking for a professional online presence.",
    features: [
      "Business Website",
      "Responsive Design",
      "SEO Ready",
      "Contact Form",
      "Social Media Integration",
    ],
  },

  {
    plan: "Professional",
    price: "₹24,999",
    popular: true,
    description:
      "Ideal for growing businesses that need a powerful website with custom functionality.",
    features: [
      "MERN Stack Website",
      "Admin Panel",
      "Custom Dashboard",
      "Authentication",
      "Database Integration",
      "SEO Ready",
    ],
  },

  {
    plan: "Enterprise",
    price: "Custom",
    description:
      "Advanced solutions for businesses that need custom software and scalable systems.",
    features: [
      "Custom Web Application",
      "ERP / CRM Solutions",
      "Advanced Admin Panel",
      "Cloud Deployment",
      "API Integration",
      "Priority Support",
    ],
  },
];

const PricingTable = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="font-semibold uppercase tracking-widest text-blue-600">
              Pricing
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Choose Your Plan
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
              Flexible pricing options designed for startups, growing
              businesses and enterprises.
            </p>
          </div>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            >
              <PricingCard {...plan} />
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              Need something different?
            </p>

            <Link
              to="/contact"
              className="mt-2 inline-flex items-center font-semibold text-blue-600 hover:text-blue-700"
            >
              Talk to us about your custom requirements
              <span className="ml-2">→</span>
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default PricingTable;
