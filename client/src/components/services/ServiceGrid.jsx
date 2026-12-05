import {
  HiOutlineCodeBracket,
  HiOutlineComputerDesktop,
  HiOutlineShoppingCart,
  HiOutlinePaintBrush,
  HiOutlineMagnifyingGlass,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";

import ServiceCard from "./ServiceCard";

const ServiceGrid = () => {
  const services = [
    {
      title: "Modern Website Development",
      description:
        "Modern, responsive and SEO-friendly websites designed to create a strong online presence for your business.",
      icon: <HiOutlineComputerDesktop />,
      slug: "website-development",
    },
    {
      title: "MERN Stack Development",
      description:
        "Powerful full-stack web applications built using React, Node.js, Express and MongoDB.",
      icon: <HiOutlineCodeBracket />,
      slug: "mern-stack-development",
    },
    {
      title: "Custom Web Applications",
      description:
        "Business-focused web applications built according to your processes, requirements and goals.",
      icon: <HiOutlineCodeBracket />,
      slug: "custom-web-applications",
    },
    {
      title: "E-Commerce Development",
      description:
        "Professional online stores with product management, orders, payments and customer-friendly experiences.",
      icon: <HiOutlineShoppingCart />,
      slug: "e-commerce-development",
    },
    {
      title: "UI / UX Design",
      description:
        "Clean, modern and user-friendly interfaces designed to provide an excellent digital experience.",
      icon: <HiOutlinePaintBrush />,
      slug: "ui-ux-design",
    },
    {
      title: "SEO & Digital Marketing",
      description:
        "SEO-friendly solutions designed to improve search visibility, website performance and organic traffic.",
      icon: <HiOutlineMagnifyingGlass />,
      slug: "seo-digital-marketing",
    },
    {
      title: "Website Maintenance",
      description:
        "Reliable website maintenance, updates, bug fixing, security improvements and technical support.",
      icon: <HiOutlineWrenchScrewdriver />,
      slug: "website-maintenance",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard
          key={service.slug}
          title={service.title}
          description={service.description}
          icon={service.icon}
          slug={service.slug}
        />
      ))}
    </div>
  );
};

export default ServiceGrid;