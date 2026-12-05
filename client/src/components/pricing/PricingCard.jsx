
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";

const PricingCard = ({ plan, price, description, features, popular }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className={`relative flex h-full flex-col rounded-3xl p-8
      bg-white border transition duration-300
      hover:-translate-y-2 hover:shadow-2xl
      ${
        popular
          ? "border-blue-600 shadow-xl ring-1 ring-blue-600"
          : "border-slate-200 shadow-sm"
      }`}
    >
      {/* Popular Badge */}
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-md">
            Most Popular
          </span>
        </div>
      )}

      {/* Plan */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900">
          {plan}
        </h3>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-600">
          {description}
        </p>

        {/* Price */}
        <div className="mt-6">
          <span className="text-5xl font-black text-blue-600">
            {price}
          </span>

          {price !== "Custom" && (
            <span className="ml-2 text-sm text-gray-500">
              starting
            </span>
          )}
        </div>
      </div>

      {/* Features */}
      <ul className="mt-8 flex-1 space-y-4">
        {features.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-gray-700"
          >
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <FaCheck className="text-xs" />
            </span>

            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Button */}
      <Link
        to="/contact"
        className={`mt-10 flex w-full items-center justify-center
        rounded-xl py-4 font-semibold transition duration-300
        ${
          popular
            ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
            : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
        }`}
      >
        {price === "Custom" ? "Request a Quote" : "Choose Plan"}
        <span className="ml-2">→</span>
      </Link>
    </motion.div>
  );
};

export default PricingCard;
