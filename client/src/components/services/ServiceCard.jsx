import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi2";

const ServiceCard = ({
  title,
  description,
  icon,
  slug,
}) => {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 leading-7 text-gray-600">
        {description}
      </p>

      {/* Link */}
      <Link
        to={`/services/${slug}`}
        className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
      >
        Learn More
        <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default ServiceCard;